/**
 * ============================================================================
 * CENTRAL WEBSITE COPY CONFIGURATION
 * ============================================================================
 * Edit any headline, rotating phrase, subtitle, CTA button label, metric,
 * feature card, FAQ answer, or footer link here. Every landing section reads
 * directly from this single file so you can update all website text in one place.
 */

export const SITE_TEXT = {
  brand: {
    name: "Nexora AI",
    shortName: "Nexora",
  },

  navbar: {
    links: [
      { label: "Platform", href: "/platform" },
      { label: "Solutions", href: "/solutions" },
      { label: "Gateway", href: "/#sandbox", badge: "NEW" },
      { label: "Pricing", href: "/pricing" },
      { label: "Developers", href: "/developers" },
    ],
    signInLabel: "Sign in",
    getStartedLabel: "Get started",
    consoleLabel: "Open Client Console",
  },

  hero: {
    ratingScore: "4.9",
    ratingLabel: "Developer Rating",
    uptimeScore: "99.99%",
    uptimeLabel: "Anycast Uptime",
    /** Use `\n` to break lines in the interactive TechText canvas wordmark. */
    headline: "AI Powered Gateway to\nScale Your Infrastructure",
    subtitle:
      "Route Gemini, OpenAI, and Anthropic requests through one unified endpoint, govern customer token quotas, and settle billing seamlessly in USD or PKR.",
    primaryCta: "Get started free",
    secondaryCta: "Open console",
    trustedLabel:
      "Powering production AI workloads across frontier models & local payment rails",
  },

  metrics: {
    /** Heading format: `${headingPrefix} [RotatingWord] \n ${headingSuffix}` */
    headingPrefix: "Simplify AI",
    rotatingWords: ["governance", "routing", "quotas", "billing"],
    headingSuffix: "for modern teams",
    subtitle:
      "One clean control plane for multi-model inference, token quotas, and PKR/USD billing.",
    quadrants: [
      {
        titlePrefix: "Sub-",
        target: 20,
        decimals: 0,
        titleSuffix: "ms edge routing",
        desc: "Keep every inference call fast across 32 Anycast PoPs with zero-copy TLS termination and automated provider failover.",
      },
      {
        titlePrefix: "",
        target: 5,
        decimals: 0,
        titleSuffix: " mins to production",
        desc: "Drop in one OpenAI-compatible base URL, generate scoped SHA-256 keys, and switch models without redeploying.",
      },
      {
        titlePrefix: "",
        target: 40,
        decimals: 0,
        titleSuffix: "% lower token spend",
        desc: "Hard zero-overdraft token ceilings, semantic prompt caching, and per-organization metering eliminate surprise bills.",
      },
      {
        titlePrefix: "",
        target: 99.99,
        decimals: 2,
        titleSuffix: "% gateway uptime",
        desc: "Row-level tenant isolation in Postgres, encrypted API secrets, and real-time Safepay, PayFast, and Raast settlement.",
      },
    ],
  },

  scrollStory: {
    eyebrow: "Request Lifecycle",
    heading: "Built for predictable latency from ingress to completion",
    subtitle:
      "Scroll through the four lightweight stages every inference request traverses inside the Nexora edge runtime.",
    stages: [
      {
        step: "01",
        label: "Edge Ingress",
        title: "Anycast TLS 1.3 handshake in under 2ms",
        summary:
          "Every client request terminates at the nearest of 32 edge points of presence. DDoS mitigation and IP allowlisting execute cleanly before authentication touches your quota pool.",
        metricLabel: "Ingress Overhead",
        metricValue: "1.8 ms",
        status: "TLS 1.3 • HTTP/3",
        payload: `POST /api/v1/chat/completions
Host: api.nexora.cloud
X-Nexora-PoP: sin-edge-01 (1.8ms)`,
      },
      {
        step: "02",
        label: "Quota Gate",
        title: "SHA-256 key verification & zero-overdraft cap",
        summary:
          "Scoped credentials are hashed and verified against Postgres Row-Level Security guardrails. Exhausted workspaces receive a predictable HTTP 429 response instead of surprise provider bills.",
        metricLabel: "Policy Evaluation",
        metricValue: "0.6 ms",
        status: "SHA-256 + RLS",
        payload: `{
  "workspace_id": "ws_prod_01",
  "quota_remaining": "60,800,000 tokens",
  "guardrail": "zero_overdraft_enforced"
}`,
      },
      {
        step: "03",
        label: "Semantic Cache",
        title: "Serve recurring prompts at edge memory speed",
        summary:
          "High-similarity queries (cosine >= 0.96) resolve straight from isolated encrypted vector storage, cutting recurring token spend by up to 40% without invoking upstream models.",
        metricLabel: "Warm Cache Hit",
        metricValue: "4.2 ms",
        status: "Cosine >= 0.96",
        payload: `cache_status: "HIT"
similarity: 0.984
upstream_tokens_saved: 1,420`,
      },
      {
        step: "04",
        label: "Model Failover",
        title: "Dispatch to Gemini, GPT-4o, or Claude seamlessly",
        summary:
          "If any upstream model throttles or spikes in latency, Nexora's circuit breaker automatically shifts traffic to your configured fallback provider without dropping active SSE streams.",
        metricLabel: "Switchover Time",
        metricValue: "< 12 ms",
        status: "0.00% Drop",
        payload: `{
  "model": "google/gemini-3.8-flash",
  "failover_mesh": "active",
  "retention": "volatile_ram_only"
}`,
      },
    ],
  },

  workspaceSplit: {
    headingLine1: "Your all-in-one AI",
    headingLine2: "gateway workspace",
    subtitle:
      "Provision scoped API keys, route frontier models, and track token quotas in one unified control plane.",
    leftCard: {
      title: "Turn prompts into production APIs",
      description:
        "Replace multiple provider SDKs with one OpenAI-compatible endpoint, complete with real-time token metering.",
    },
    rightCard: {
      title: "Govern quotas & local payments",
      description:
        "Accept Safepay 3DS cards, PayFast wallets, and SadaPay/Raast transfers with instant webhook quota provisioning.",
    },
  },

  tabbedWorkflow: {
    headingLine1: "Manage AI workloads faster",
    headingLine2: "with your team",
    subtitle:
      "Route models, govern quotas, and audit every API credential from a single streamlined platform.",
    tabs: {
      routing: {
        label: "Routing",
        heading: "Simplify model routing for modern teams",
        description:
          "Break free from single-provider bottlenecks. Dispatch requests across Gemini, OpenAI, and Anthropic with sub-20ms Anycast edge routing.",
      },
      quotas: {
        label: "Quotas",
        heading: "Enforce token ceilings without manual spreadsheets",
        description:
          "Assign monthly token allowances per customer organization, monitor real-time usage, and prevent surprise upstream overages.",
      },
      security: {
        label: "Security",
        heading: "Enterprise RLS & SHA-256 credential governance",
        description:
          "Raw API keys are revealed once and hashed at rest with SHA-256. Every tenant row is gated by database-backed Postgres RLS.",
      },
    },
  },

  edgeParallax: {
    eyebrow: "Global Anycast Mesh",
    headingLine1: "32 global PoPs.",
    headingLine2: "Zero regional bottlenecks.",
    subtitle:
      "Traffic routes through BGP Anycast to terminate TLS close to your application servers, cutting handshakes and preserving 99.99% availability.",
  },

  modelCatalog: {
    eyebrow: "Model Catalog",
    heading: "One unified schema across every frontier model",
    ctaLabel: "Browse all models",
  },

  threeCardGrid: {
    headingLine1: "Plan workloads and scale",
    headingLine2: "models effortlessly",
    subtitle:
      "Built-in primitives for multi-provider inference, key lifecycle, and live telemetry.",
    cards: [
      {
        title: "Multi-Model Routing",
        desc: "Switch seamlessly between Gemini, OpenAI, and Anthropic using a single standardized schema.",
      },
      {
        title: "Scoped API Credentials",
        desc: "Issue and revoke per-service keys with granular model scopes and instant rate-limit enforcement.",
      },
      {
        title: "Real-Time Usage Ledger",
        desc: "Track prompt/completion tokens, latency percentiles, and tenant billing receipts automatically.",
      },
    ],
  },

  integrationsSplit: {
    heading: "Organize traffic and boost engineering velocity",
    subtitle:
      "From startup prototypes to multi-tenant AI SaaS platforms, centralize every provider key and payment channel in one place.",
    primaryCta: "Get started free",
    secondaryCta: "Explore pricing",
    rows: [
      {
        title: "Google Gemini 3.8 & Veo",
        desc: "Ultra-low latency multimodal text, code, and generative video inference via official OpenAI-compatible endpoints.",
      },
      {
        title: "OpenAI & Anthropic",
        desc: "Route GPT-4o and Claude 3.5 Sonnet payloads seamlessly with unified API keys and shared quota governance.",
      },
      {
        title: "Safepay, PayFast & SadaPay",
        desc: "Frictionless PKR and USD checkout with 3DS Mastercard/Visa, Raast instant transfers, and automated webhook activation.",
      },
    ],
  },

  developerSection: {
    badge: "Rapid Integration",
    heading: "Zero refactoring. OpenAI-SDK compatible.",
    subtitle:
      "Swap two lines of configuration in your existing codebase. Route requests to Gemini 3.8 Flash, Google Veo, Claude, and GPT without altering your payload schemas.",
  },

  consoleShowcase: {
    headingLine1: "Smart AI infrastructure",
    headingLine2: "for growing teams",
    subtitle:
      "Monitor token pools, manage team keys, and settle invoices inside a fast, intuitive dashboard.",
    primaryCta: "Create free workspace",
    secondaryCta: "Launch live dashboard",
  },

  securityCompliance: {
    badge: "Sovereignty & Governance",
    heading: "Security grounded into every gateway token",
    subtitle:
      "Engineered from day one for regulated teams. Control your AI workloads without compromising data sovereignty or compliance.",
  },

  simulator: {
    badge: "Interactive Runtime",
    heading: "Test routing, caching & latency in real time",
    subtitle:
      "Execute simulated gateway requests to verify prompt evaluation, token accounting, and failover speed.",
  },

  pricing: {
    badge: "PKR & USD Settlement via Safepay, PayFast & SadaPay",
    heading: "Predictable plans. No overdraft surprises.",
    subtitle:
      "Provision token quotas, Google Veo video seconds, and image units tailored to your workload.",
    plans: [
      {
        name: "Starter",
        badge: "Experimentation",
        description:
          "Ideal for solo engineers, prototypes, and teams testing unified AI gateway routing.",
        price: "$49",
        pkrPrice: "₨13,720",
        numericPkr: 13720,
        numericUsd: 49,
        tokens: 10_000_000,
        period: "/ month",
        isPopular: false,
        ctaText: "Start Starter Plan",
        features: [
          "10,000,000 monthly token quota",
          "Up to 3 active API keys",
          "Access to Gemini 3.8 Flash & GPT-4o",
          "25 GB vector cache storage",
          "Basic rate limiting (600 RPM)",
        ],
      },
      {
        name: "Growth",
        badge: "Most Popular",
        description:
          "Designed for startups and engineering teams deploying production AI workloads.",
        price: "$249",
        pkrPrice: "₨69,720",
        numericPkr: 69720,
        numericUsd: 249,
        tokens: 75_000_000,
        period: "/ month",
        isPopular: true,
        ctaText: "Start Growth Plan",
        features: [
          "75,000,000 monthly token quota",
          "Up to 25 scoped API keys",
          "Full access: Gemini, Veo, Claude, GPT",
          "150 GB encrypted vector storage",
          "Sub-20ms multi-region gateway proxy",
          "High-throughput limits (2,500 RPM)",
        ],
      },
      {
        name: "Enterprise",
        badge: "Custom Scale",
        description:
          "Dedicated infrastructure, custom SLAs, audit compliance, and private VPC routing.",
        price: "Custom",
        pkrPrice: "Custom",
        numericPkr: 0,
        numericUsd: 0,
        tokens: 250_000_000,
        period: "",
        isPopular: false,
        ctaText: "Contact Sales",
        features: [
          "Custom or multi-billion token quotas",
          "Unlimited granular API keys",
          "Private edge proxy & dedicated VPC",
          "99.99% uptime SLA with financial backing",
          "SOC2 Type II & HIPAA compliance docs",
        ],
      },
    ],
  },

  faq: {
    heading: "Frequently asked questions",
    subtitle:
      "Everything you need to know about gateway routing, token quotas, and billing.",
    items: [
      {
        q: "How does the Nexora gateway route AI requests?",
        a: "Nexora authenticates your scoped nx_live_... API key via SHA-256 hash, validates your active workspace token quota in Postgres, and routes requests directly to Google Gemini 3.8, OpenAI GPT-4o, or Anthropic Claude 3.5 with zero prompt persistence.",
      },
      {
        q: "How does Google Veo video generation billing work?",
        a: "Unlike text models measured in prompt and completion tokens, Google Veo video inference is metered per active second of high-definition video produced ($0.150 / active second). Our Commercial Quota Calculator supports budgeting video seconds alongside text tokens.",
      },
      {
        q: "What happens when an organization reaches 100% of its monthly quota?",
        a: "Nexora enforces zero-overdraft governance. Once consumed tokens reach your workspace allocation, /api/v1/chat/completions cleanly returns HTTP 429 so no unauthorized upstream spend can occur. Admins can expand quotas immediately from the dashboard.",
      },
      {
        q: "Does Nexora store or train on prompt payloads?",
        a: "No. Prompts stream ephemerally to the upstream provider and responses stream back to your client. Only operational metadata (token counts, latency, and HTTP status codes) is written to usage_records for analytics and billing.",
      },
      {
        q: "Can we pay for token quotas in Pakistani Rupees (PKR)?",
        a: "Yes. Nexora natively supports PKR and USD billing with Safepay 3DS cards, PayFast (1Link / JazzCash / Easypaisa), and direct SadaPay / Raast transfers.",
      },
    ],
  },

  ctaBanner: {
    badge: "Unified Control Plane",
    heading: "Ship resilient AI infrastructure in minutes",
    subtitle:
      "Route Gemini, GPT-4o, and Claude through a single endpoint with strict zero-overdraft quotas and seamless USD or PKR settlement.",
    primaryCta: "Get started free",
    secondaryCta: "Open console",
  },

  footer: {
    tagline:
      "Unified AI gateway routing Gemini, OpenAI, and Anthropic with real-time token governance and local PKR settlement.",
    emailPlaceholder: "Work email for updates",
    subscribedMessage: "Subscribed to release notes",
  },
};
