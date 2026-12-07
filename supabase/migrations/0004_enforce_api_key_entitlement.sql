-- 0004_enforce_api_key_entitlement.sql — block unpaid customers from creating API keys
--
-- Ensures customers cannot insert rows into public.api_keys until their
-- organization has either an active, non-expired paid subscription OR a
-- positive, non-expired token quota allocation (or caller is an admin).
-- Also sets newly created organization plans to 'free' instead of 'growth'.

alter table public.organizations
  alter column plan set default 'free';

create or replace function public.org_has_active_api_access(p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    (select auth.uid()) is not null
    and (
      (select public.is_admin())
      or (
        p_org_id = (select public.current_org_id())
        and (
          exists (
            select 1
            from public.subscriptions s
            where s.organization_id = p_org_id
              and s.status = 'active'
              and s.current_period_end > now()
          )
          or exists (
            select 1
            from public.quota_allocations q
            where q.organization_id = p_org_id
              and q.tokens_allocated > 0
              and q.period_end > now()
          )
        )
      )
    );
$$;

revoke execute on function public.org_has_active_api_access(uuid) from public;
grant execute on function public.org_has_active_api_access(uuid) to authenticated;

drop policy if exists api_keys_insert_own_org on public.api_keys;
create policy api_keys_insert_own_org
  on public.api_keys for insert to authenticated
  with check (
    (
      organization_id = (select public.current_org_id())
      and created_by = (select auth.uid())
      and (select public.org_has_active_api_access(organization_id))
    )
    or (select public.is_admin())
  );
