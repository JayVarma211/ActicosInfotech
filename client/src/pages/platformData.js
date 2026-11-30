export const platformPages = [
  {
    slug: "whatsapp",
    name: "WhatsApp",
    pageTitle: "WhatsApp Business API",
    eyebrow: "Channels · WhatsApp Business API",
    title: ["WhatsApp, built for ", "business", "."],
    lede: "Templates, bots and two-way support on the channel customers open first. One thread from opt-in to resolution, with AI and people working from the same record.",
    meta: [
      { value: "24/7", label: "Two-way conversations" },
      { value: "1 API", label: "Messages, media & templates" },
      { value: "6", label: "Channels on one record" },
      { value: "Opt-in", label: "Consent-aware messaging" }
    ],
    intro: {
      title: ["A channel is only useful when it can ", "finish the job", "."],
      body: [
        "WhatsApp is where customers already ask questions, confirm orders and chase support. Acticos connects the Business API to the same intelligence layer as every other channel, so a conversation does not restart when the channel changes.",
        "Send approved templates, run context-aware bots, hand over to a person with the full transcript and measure what happened after the message landed."
      ],
      chips: ["Business messaging", "Automated chatbot workflows", "Customer notifications", "Interactive conversations", "Customer support automation", "API integrations"]
    },
    features: [
      { icon: "bot", title: "Bots with memory", body: "Intent, order history and consent travel with the conversation. Bots answer the actual question, then route or escalate when confidence drops." },
      { icon: "send", title: "Campaigns that adapt", body: "Launch approved templates to the right segment, read engagement in real time and switch channel automatically when delivery stalls." },
      { icon: "shield", title: "Compliance by default", body: "Opt-in state, template categories and messaging windows are enforced before a send, with a full audit trail behind every decision." }
    ],
    steps: [
      { title: "Verify the business", body: "Connect your WhatsApp Business Account, verify the number and set the display profile customers will recognise." },
      { title: "Build the journey", body: "Start from a template or design a flow that mixes AI, agents and automated follow-ups across channels." },
      { title: "Measure resolution", body: "Track delivery, replies and outcomes — not just messages sent — with retries and handovers visible in one place." }
    ],
    faq: [
      { q: "Do we need our own WhatsApp Business Account?", a: "Yes. Acticos works with your existing WhatsApp Business Account and phone number, or helps you set one up during onboarding." },
      { q: "Can AI and human agents share the same thread?", a: "Yes. Handovers are OTP-verified and carry the transcript, intent and consent state, so the customer never repeats their story." },
      { q: "What happens when WhatsApp delivery fails?", a: "Workflow Intelligence can retry, fall back to SMS or RCS, or escalate to a person based on the rules you define." }
    ],
    related: ["sms-rcs", "voice-ai", "unified-inbox"]
  },
  {
    slug: "sms-rcs",
    name: "SMS & RCS",
    pageTitle: "SMS & RCS",
    eyebrow: "Channels · SMS & RCS",
    title: ["SMS and RCS, with a ", "safety net", "."],
    lede: "OTP, transactional and fallback messaging with global routes and local sender IDs — plus verified RCS cards when the handset supports rich experiences.",
    meta: [
      { value: "2", label: "Channels, one API" },
      { value: "Global", label: "Routes & sender IDs" },
      { value: "OTP", label: "Sub-second delivery focus" },
      { value: "Rich", label: "RCS cards & actions" }
    ],
    intro: {
      title: ["Reach every handset, then make it ", "interactive", "."],
      body: [
        "SMS is still the most reliable way to reach a customer. RCS adds verified branding, rich cards and suggested actions on the handsets that support it.",
        "Acticos routes each message to the best option, falls back automatically when delivery fails and keeps the same customer record across both."
      ],
      chips: ["Transactional SMS", "Promotional SMS", "OTP messaging", "Delivery notifications", "RCS messaging", "Interactive business messaging"]
    },
    features: [
      { icon: "bolt", title: "Priority OTP routes", body: "Dedicated routes, local sender IDs and retry logic keep time-sensitive codes moving without exposing the plumbing to your team." },
      { icon: "rcs", title: "Rich RCS experiences", body: "Verified sender identity, carousels and suggested replies turn a notification into an interaction customers can complete in place." },
      { icon: "workflow", title: "Failover built in", body: "If an RCS message cannot be delivered, Workflow Intelligence can retry over SMS or move the conversation to another channel." }
    ],
    steps: [
      { title: "Choose the route", body: "Map countries, sender IDs and message types to the routes that meet your delivery and compliance requirements." },
      { title: "Send once", body: "Use one API for SMS and RCS. Acticos handles formatting, fallback and delivery receipts." },
      { title: "Watch delivery", body: "See per-country delivery, failure reasons and retries, then tune routing without touching application code." }
    ],
    faq: [
      { q: "Can we keep our existing sender IDs?", a: "In most markets, yes. Acticos maps your approved sender IDs to the routes you use and documents any local registration requirements." },
      { q: "Does RCS require a separate integration?", a: "No. RCS and SMS share the same API and customer record. Acticos decides which one a handset can receive." },
      { q: "How does fallback work?", a: "You define the order and timing. If a message is not delivered, the workflow retries on the next channel and logs the reason." }
    ],
    related: ["whatsapp", "workflow-intelligence", "developer-api"]
  },
  {
    slug: "voice-ai",
    name: "Voice AI",
    pageTitle: "Voice AI",
    eyebrow: "Channels · Voice AI",
    title: ["Voice that sounds like your ", "team", "."],
    lede: "Human-like inbound and outbound calls with natural turn-taking, regional languages and a warm transfer to a person when judgement matters.",
    meta: [
      { value: "Inbound", label: "Answer & resolve" },
      { value: "Outbound", label: "Follow-ups at scale" },
      { value: "Live", label: "Warm human transfer" },
      { value: "Full", label: "Transcripts & summaries" }
    ],
    intro: {
      title: ["A phone call should not feel like a ", "phone tree", "."],
      body: [
        "Voice AI answers with your brand, verifies the caller and resolves routine requests in natural conversation. When the call needs a person, it transfers with context instead of starting over.",
        "Every call is transcribed, summarised and attached to the same customer record as chat, email and messaging."
      ],
      chips: ["AI-powered calling", "Automated voice interactions", "Customer engagement", "Call workflows", "Intelligent conversation handling", "Business process automation"]
    },
    features: [
      { icon: "mic", title: "Conversation, not IVR", body: "Callers speak normally. Voice AI handles interruptions, confirms intent and asks only the questions that move the call forward." },
      { icon: "phone", title: "Inbound and outbound", body: "Answer support lines, confirm deliveries, chase renewals or run reminders — with the same workflows and guardrails as messaging." },
      { icon: "users", title: "Transfer with context", body: "A live agent receives the transcript, verification state and a suggested next step before saying hello." }
    ],
    steps: [
      { title: "Connect the number", body: "Bring an existing line or provision a new one, then choose the languages, hours and escalation rules." },
      { title: "Design the call", body: "Describe the outcomes you need. Voice AI handles the dialogue; you define the guardrails, disclosures and handover points." },
      { title: "Review every call", body: "Read transcripts, listen to flagged calls and feed corrections back into the workflow." }
    ],
    faq: [
      { q: "Which languages are supported?", a: "Voice AI supports English and major Indian languages out of the box, with additional languages available during onboarding." },
      { q: "Can calls be recorded?", a: "Yes, with consent-aware recording and configurable retention. Recordings and transcripts stay attached to the customer record." },
      { q: "When does it hand over to a human?", a: "Whenever confidence drops, the caller asks for a person or a rule you define is triggered. Transfers include full context." }
    ],
    related: ["whatsapp", "unified-inbox", "ai-products"]
  },
  {
    slug: "email-instagram",
    name: "Email & Instagram",
    pageTitle: "Email & Instagram",
    eyebrow: "Channels · Email & Instagram",
    title: ["Lifecycle messaging across email and ", "Instagram", "."],
    lede: "Campaigns, transactional mail and DM automation that share the same customer record as your messaging channels — no split memory.",
    meta: [
      { value: "Lifecycle", label: "Campaigns & flows" },
      { value: "DM", label: "Instagram automation" },
      { value: "1 record", label: "Across every channel" },
      { value: "Smart", label: "Send-time optimisation" }
    ],
    intro: {
      title: ["The channel changes. The customer should not have to ", "repeat", "."],
      body: [
        "Email is still where receipts, renewals and long-form updates live. Instagram is where customers discover and ask. Both belong in the same operational view as WhatsApp and SMS.",
        "Acticos connects lifecycle email and Instagram DMs to the intelligence layer, so a conversation that starts in a comment can finish in the inbox."
      ],
      chips: ["Lifecycle messaging", "Customer communication", "Instagram messaging integration", "Automated communication workflows", "Engagement management"]
    },
    features: [
      { icon: "mail", title: "Lifecycle that listens", body: "Trigger campaigns from behaviour, pause them when a customer replies and hand the thread to an agent with full history." },
      { icon: "ig", title: "Instagram DMs at scale", body: "Answer product questions, qualify intent and route high-value conversations to the right person without copying and pasting." },
      { icon: "database", title: "One customer record", body: "Email, Instagram, WhatsApp and SMS share consent, history and outcomes, so reporting finally agrees with itself." }
    ],
    steps: [
      { title: "Connect the domain", body: "Verify your sending domain and Instagram business account, then map the journeys you already run." },
      { title: "Unify the audience", body: "Bring segments from your CRM or build them from behaviour across channels." },
      { title: "Orchestrate the follow-up", body: "Let Workflow Intelligence decide the next channel when an email is opened but not answered, or a DM goes quiet." }
    ],
    faq: [
      { q: "Do we need a separate email provider?", a: "No. Acticos sends transactional and lifecycle email directly, or connects to your existing provider if you prefer." },
      { q: "Can Instagram DMs create support tickets?", a: "Yes. DMs can open a conversation in the unified inbox, trigger workflows or hand over to an agent with full context." },
      { q: "How is consent handled?", a: "Consent and opt-out state are stored on the shared customer record and checked before any channel is used." }
    ],
    related: ["whatsapp", "sms-rcs", "unified-inbox"]
  },
  {
    slug: "workflow-intelligence",
    name: "Workflow Intelligence",
    pageTitle: "Workflow Intelligence",
    eyebrow: "Platform · Workflow Intelligence",
    title: ["Decide, retry, escalate — ", "automatically", "."],
    lede: "The automation brain behind every channel. Workflow Intelligence reads context, chooses the next best action and logs why it happened.",
    meta: [
      { value: "Real-time", label: "Decisioning" },
      { value: "6", label: "Channels orchestrated" },
      { value: "Auto", label: "Retry & failover" },
      { value: "Full", label: "Audit trail" }
    ],
    intro: {
      title: ["Static flows break. Behaviour-based logic ", "adapts", "."],
      body: [
        "Most platforms stop at delivery. Workflow Intelligence keeps working after the message lands — reading silence, switching channels, retrying and escalating with full context attached.",
        "Every decision is explainable. Intent, confidence, channel, retry and agent action are recorded, so you can answer the question every ops leader eventually asks: why did this happen?"
      ],
      chips: ["Behaviour triggers", "Channel failover", "Retry policies", "Escalation rules", "Explainable decisions"]
    },
    features: [
      { icon: "workflow", title: "Next best action", body: "Decide whether to send, wait, switch channel or hand over based on context instead of a diagram nobody updates." },
      { icon: "bolt", title: "Retries that respect the customer", body: "Backoff, quiet hours and channel preference are enforced automatically, so follow-ups feel helpful rather than desperate." },
      { icon: "chart", title: "Outcome reporting", body: "Measure replies, resolutions and revenue by workflow, segment and channel — not just delivery rates." }
    ],
    steps: [
      { title: "Map the outcome", body: "Start with the business result — a confirmed delivery, a completed payment, a renewal — and work backwards." },
      { title: "Define the rules", body: "Use templates for common journeys or compose your own triggers, waits, branches and handover points." },
      { title: "Watch it learn", body: "Review decision logs and outcomes, then tune thresholds without redeploying your application." }
    ],
    faq: [
      { q: "Do we need engineers to build workflows?", a: "No. Most journeys are composed visually. Engineers can extend them through templates, webhooks and the REST API when needed." },
      { q: "Can workflows talk to our CRM?", a: "Yes. Use webhooks and callbacks to read and write customer data, or bring events in through the API." },
      { q: "Is every decision auditable?", a: "Yes. Each step records the input, rule, channel and outcome, including agent actions and handovers." }
    ],
    related: ["unified-inbox", "developer-api", "ai-products"]
  },
  {
    slug: "unified-inbox",
    name: "Unified inbox",
    pageTitle: "Unified inbox",
    eyebrow: "Platform · Unified inbox",
    title: ["One operational view for every ", "conversation", "."],
    lede: "A single workspace for WhatsApp, SMS, RCS, Instagram, voice and email — with AI-drafted replies, routing and the context agents actually need.",
    meta: [
      { value: "1", label: "Workspace" },
      { value: "6", label: "Channels in one thread" },
      { value: "AI", label: "Drafted replies" },
      { value: "Live", label: "SLA & routing" }
    ],
    intro: {
      title: ["No tabs. No repeated story. No ", "guessing", "."],
      body: [
        "Agents should not need three dashboards to answer one question. The unified inbox brings every channel into one thread, with the customer record, order data and prior conversations alongside it.",
        "AI drafts the next best reply and surfaces the relevant context. Your team edits, approves or takes over."
      ],
      chips: ["Shared team inbox", "Smart assignment", "AI-drafted replies", "SLA timers", "Customer timeline"]
    },
    features: [
      { icon: "chart", title: "One operational picture", body: "See volume, backlog, response times and resolution by channel and team without exporting anything." },
      { icon: "spark", title: "Suggested replies", body: "Drafts arrive with confidence scores and source context, so agents start from a strong answer instead of a blank box." },
      { icon: "users", title: "Routing with judgement", body: "Assign by skill, language, workload or value. Escalations carry the transcript and consent state automatically." }
    ],
    steps: [
      { title: "Bring the channels in", body: "Connect messaging, voice and email accounts. Historic conversations map to the same customer record." },
      { title: "Set the rules", body: "Define teams, hours, SLAs and handover rules. AI takes the repetitive volume; people take the nuance." },
      { title: "Review and improve", body: "Use resolution and quality data to refine replies, routing and automation over time." }
    ],
    faq: [
      { q: "Can agents work across channels at once?", a: "Yes. An agent can reply on WhatsApp, switch to a voice call and follow up by email from the same thread." },
      { q: "Does it replace our helpdesk?", a: "It can, or it can sit alongside your existing tools through APIs and webhooks so teams keep their current process." },
      { q: "How does AI handover work?", a: "When confidence drops or a customer asks for a person, the conversation transfers with full history and verification state." }
    ],
    related: ["workflow-intelligence", "voice-ai", "whatsapp"]
  },
  {
    slug: "ai-products",
    name: "AI products",
    pageTitle: "AI products",
    eyebrow: "Platform · AI products",
    title: ["Native AI, ", "everywhere", " in the suite."],
    lede: "Discover purpose-built AI solutions — Supportix, VoiceX and FileGPT — designed to improve productivity, automate interactions and simplify business operations.",
    meta: [
      { value: "3", label: "AI products" },
      { value: "One", label: "Connected platform" },
      { value: "AI", label: "Native capabilities" },
      { value: "Support", label: "Product assistance" }
    ],
    intro: {
      title: ["Purpose-built AI for real ", "business", " problems."],
      body: [
        "Our AI products are designed around specific operational needs: customer support, voice interactions and working with documents. Each product is intended to fit into the wider Acticos communication and workflow platform.",
        "Product descriptions on this page are summaries. Confirm the live feature set with our team before making a buying decision."
      ],
      chips: ["Supportix", "VoiceX", "FileGPT"]
    },
    products: true,
    features: [
      { icon: "bot", title: "Supportix", body: "An AI-powered customer support solution designed to simplify customer assistance and support workflows." },
      { icon: "mic", title: "VoiceX", body: "An intelligent voice solution designed to enable AI-powered calling and voice interactions." },
      { icon: "doc", title: "FileGPT", body: "An AI-powered document interaction solution designed to help users work with information in files more efficiently." }
    ],
    steps: [
      { title: "Choose the right product", body: "Tell us the outcome you need. We will help match it to the product that fits your workflow." },
      { title: "Connect your data", body: "Bring the relevant customer, conversation or document context into the platform." },
      { title: "Review and refine", body: "Measure how the product performs in practice and refine the workflow with our team." }
    ],
    faq: [
      { q: "Are these separate products?", a: "Supportix, VoiceX and FileGPT are distinct products. They can be adopted individually or as part of the wider Acticos platform." },
      { q: "Can we see the products in action?", a: "Yes. Book a demo with our team and we will walk through the capabilities relevant to your use case." },
      { q: "Are the descriptions final?", a: "No. Product descriptions are summaries and should be confirmed against the current live feature set before publication or purchase." }
    ],
    related: ["workflow-intelligence", "unified-inbox", "developer-api"]
  },
  {
    slug: "developer-api",
    name: "Developer API",
    pageTitle: "Developer API",
    eyebrow: "Platform · Developer API",
    title: ["Ship your first message before the coffee ", "cools", "."],
    lede: "A clean REST API, prebuilt workflow templates, webhooks and SDKs. One endpoint for six channels, with docs that respect your time.",
    meta: [
      { value: "REST", label: "One clean API" },
      { value: "6", label: "Channels per endpoint" },
      { value: "Hooks", label: "Webhooks & callbacks" },
      { value: "Sandbox", label: "Test before you send" }
    ],
    intro: {
      title: ["The platform should get out of your ", "way", "."],
      body: [
        "Send a message, register a template or start a workflow with one request. The same API handles WhatsApp, SMS, RCS, Instagram, voice and email, so your application does not need six integrations.",
        "Webhooks report delivery, replies and retries. A sandbox lets you test the full journey before touching production traffic."
      ],
      chips: ["REST API", "JSON templates", "Webhooks", "Sandbox keys", "Postman collection", "One-line JS widget"]
    },
    features: [
      { icon: "code", title: "Predictable endpoints", body: "Consistent request shapes, idempotency keys and clear error codes across every channel and product." },
      { icon: "bolt", title: "Webhooks that tell the truth", body: "Delivery, read, reply, failure and retry events arrive with the reason attached, so your systems can react correctly." },
      { icon: "copy", title: "Templates you can fork", body: "Start from production-ready workflow JSON, change the branch logic and ship without designing orchestration from scratch." }
    ],
    steps: [
      { title: "Get a key", body: "Create a sandbox key, pick a channel and send a test message in minutes." },
      { title: "Send with confidence", body: "Use the SDK or a plain HTTP request. Templates, retries and fallback are handled by the platform." },
      { title: "Observe everything", body: "Subscribe to webhooks, replay events and inspect decision logs from the same dashboard your ops team uses." }
    ],
    code: {
      label: "cURL",
      body: `curl -X POST https://api.acticosinfotech.com/v1/messages \\
  -H "Authorization: Bearer $ACTICOS_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+91 98670 00000",
    "channel": "whatsapp",
    "template": "order_update",
    "data": { "order": "48213" }
  }'`
    },
    faq: [
      { q: "Is there an SDK?", a: "Yes. JavaScript and Python SDKs are available, alongside plain REST examples for any language." },
      { q: "Can we test without sending real messages?", a: "Yes. Sandbox keys simulate delivery, replies and failures so you can build the whole journey without production traffic." },
      { q: "How do webhooks handle retries?", a: "Failed webhook deliveries are retried with backoff. You can replay events from the dashboard when you need to." }
    ],
    related: ["workflow-intelligence", "unified-inbox", "ai-products"]
  }
];

export const platformPageMap = Object.fromEntries(platformPages.map((page) => [page.slug, page]));
