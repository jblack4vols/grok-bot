window.GROKBOT_PLAYBOOK = {
  roles: [
    {
      id: "owner",
      label: "Owner / Exec",
      title: "Own the yes. Let bots own the draft.",
      summary:
        "Start at Weekday Owner Brief and Channel Digest. Use specialists only when you need depth. Your job is cash, risk, and approvals — not re-reading every queue.",
      startHere: [
        "Weekday Owner Brief",
        "Channel Digest",
        "Chief of Staff",
        "Tristar CFO",
        "VIP Mail",
      ],
      asks: [
        {
          title: "Morning clear",
          text: "What needs a human yes before 9am — cash, VIP, material denials, and nothing sticky?",
        },
        {
          title: "Decision language",
          text: "Green-light appeal on this >$1k denial. Hold the write-off. Do not re-ask the checking-balance sticky.",
        },
        {
          title: "Fleet hygiene",
          text: "Are we over the 50-bot cap, and which unfinished shells should I cut?",
        },
      ],
    },
    {
      id: "finance",
      label: "Finance / RCM",
      title: "Five RCM seats. No extras.",
      summary:
        "Work the Overnight → Remittance → Denial → Financial Ops → Exception lane. Everything is draft-only until Jordan approves posting, payer contact, or write-off.",
      startHere: [
        "Overnight",
        "Remittance Digest",
        "Denial Management",
        "Financial Ops",
        "Exception",
        "Tristar MCP Bot",
      ],
      asks: [
        {
          title: "Cash recovery",
          text: "What did Overnight recover this morning, and which Letter IDs still need matching before any Prompt post?",
        },
        {
          title: "Appeals",
          text: "Build Thursday’s appeal worklist for denials over $1k after Wednesday’s AR scan. Packets stay draft-only.",
        },
        {
          title: "Scoreboard",
          text: "Give me cash, labor ratio, DSCR, and the one denial pattern that actually moved this week.",
        },
      ],
    },
    {
      id: "ops",
      label: "Ops / Clinical",
      title: "Hygiene first. Chart writes only on approval.",
      summary:
        "Use CRM, Credentialing, Prompt EMR Night Shift, Bi Reporting, and Process Documenter for clinic truth. Keep patient identifiers out of leadership digests.",
      startHere: [
        "CRM",
        "Credentialing",
        "Prompt EMR Night Shift",
        "Bi Reporting",
        "Process Documenter",
        "Repetitive",
      ],
      asks: [
        {
          title: "Front-door risk",
          text: "Show unverified benefits, charge-capture gaps, and auth work that can stall next week’s visits.",
        },
        {
          title: "Credentialing",
          text: "Weekly BCBS / CPR / CAQH due-soon — exclude Jordan and Morgan from pings.",
        },
        {
          title: "Unsigned work",
          text: "Work only Documents > Unsigned for POC chase. Re-fax day 10/20, then phone escalate.",
        },
      ],
    },
    {
      id: "marketing",
      label: "Marketing / Growth",
      title: "Draft everywhere. Publish nowhere alone.",
      summary:
        "Social, YouTube, SEO, and competitor research bots prepare the work. Humans publish. Rotate clinics and keep clinical voice.",
      startHere: [
        "Social Media",
        "Social Media Post All",
        "YouTube Growth",
        "Website & SEO Bot",
        "Stalk Bot",
        "Occ Med Research",
      ],
      asks: [
        {
          title: "Weekly posts",
          text: "Draft 3–5 LinkedIn/FB posts for Bean Station, Newport, then Jefferson City. Do not publish.",
        },
        {
          title: "Syndication",
          text: "Syndicate this approved FB post to LinkedIn Page, IG, TikTok, GBP, and YouTube @tristarpt — not Nextdoor.",
        },
        {
          title: "Local demand",
          text: "Find WC / Occ Med employer prospects near Morristown first, Maryville second.",
        },
      ],
    },
  ],

  cadence: [
    {
      time: "5:30–6:00",
      title: "Overnight queue",
      detail: "Skim recovered dollars and Letter ID gaps. Queue only — never post to Prompt yet.",
      example:
        "Bot: “$18.4k recovered across 3 payers. 2 Letter IDs unmatched — hold Prompt post.” You: “Match those two, then queue. Do not post.”",
    },
    {
      time: "7:00",
      title: "Overnight digest + BI scorecard",
      detail: "Denial clusters, clinic outliers, soft collections. Aggregates only.",
      example:
        "Bot: “Bean Station soft collections; Humana timed-units spike. No PHI.” You: “Send the Humana cluster to Remittance Digest for coding flag.”",
    },
    {
      time: "7:15–8:15",
      title: "RCM fleet package",
      detail: "One picture from Multi-Bot Orchestration across the five RCM seats.",
      example:
        "Ask Multi-Bot: “RCM morning package for the 8:30 brief — cite fleet, don’t re-pull PLB.”",
    },
    {
      time: "8:00–8:30",
      title: "Owner Brief + Channel Digest",
      detail: "Answer only new asks. Ignore sticky items unless cash or risk changed.",
      example:
        "Bot re-asks checking balance. You: “Sticky — do not re-ask unless cash picture changes. Green-light the $1.2k appeal only.”",
    },
    {
      time: "9:00",
      title: "Chief of Staff check-in",
      detail: "Clear approvals sitting in bot threads. Route deep work to specialists.",
      example:
        "You: “Route the unsigned POC backlog to Prompt EMR Night Shift. Status only back in CoS.”",
    },
    {
      time: "2:00 / 4:00",
      title: "Delta pass",
      detail: "Quiet Owner Brief and Payment Watch. VIP unreplied remind by 5pm.",
      example:
        "VIP Mail: “Jeff Taylor still unreplied at 4:55.” You: “Draft a 3-line reply. Do not send.”",
    },
  ],

  scenarios: [
    {
      id: "denial",
      tag: "Finance / RCM",
      title: "Material denial needs an appeal",
      situation:
        "Wednesday AR scan found a Humana denial over $1k. Thursday is appeal day. Packet must stay draft-only.",
      bot: "Denial Management",
      steps: [
        {
          who: "You",
          text: "Build Thursday’s appeal worklist for denials over $1k from Wednesday’s AR scan. Packets stay draft-only. No payer email.",
        },
        {
          who: "Bot",
          text: "3 appeals drafted. Top item: Humana timed-units vs minutes, ~$1.4k. Root cause looks coding, not eligibility. Awaiting green-light.",
        },
        {
          who: "You",
          text: "Green-light coding review then appeal on the $1.4k. Hold the other two. Do not send payer mail yet.",
        },
      ],
      why: "You named the threshold, kept draft-only explicit, and answered with decide language — not ‘looks good’.",
    },
    {
      id: "owner-morning",
      tag: "Owner",
      title: "8:30 Owner Brief with sticky noise",
      situation:
        "Owner Brief re-asks checking balance and a declined RingBoost pack while a real VIP and a denial need answers.",
      bot: "Weekday Owner Brief",
      steps: [
        {
          who: "Bot",
          text: "Needs-you: (1) checking balance sticky (2) RingBoost pack (3) VIP Amy unread 18m (4) $1.2k denial appeal draft ready.",
        },
        {
          who: "You",
          text: "Ignore (1) and (2) unless cash/risk changed. Draft a reply for Amy — do not send. Green-light the $1.2k appeal.",
        },
        {
          who: "Bot",
          text: "Sticky items held. Amy reply drafted in thread. Appeal marked green-light / draft-only until send approval.",
        },
      ],
      why: "One decision surface. Sticky discipline keeps the brief short enough that leaders actually clear it.",
    },
    {
      id: "remit",
      tag: "Finance",
      title: "Overnight recovered cash — do not post yet",
      situation:
        "Overnight queued ERAs with two unmatched Letter IDs. Someone asks if they can post to Prompt now.",
      bot: "Overnight",
      steps: [
        {
          who: "You",
          text: "What’s new recovered overnight? List unmatched Letter IDs. Queue only — nothing posted to Prompt, no mail, no payer contact.",
        },
        {
          who: "Bot",
          text: "$12.7k recovered. Letter IDs 55340 and 88211 unmatched. BlueCare 55340 positive WO PLB may be money withheld — match before posting.",
        },
        {
          who: "You",
          text: "Hold Prompt post until both IDs match. Escalate 55340 to Remittance Digest as an exception flag.",
        },
      ],
      why: "Overnight never posts to PMS. Matching Letter IDs prevents false ‘recovered’ cash from hitting the books.",
    },
    {
      id: "social",
      tag: "Marketing",
      title: "Monday clinic content batch",
      situation:
        "Marketing needs this week’s posts. Clinics rotate. Nothing publishes until a human says so.",
      bot: "Social Media",
      steps: [
        {
          who: "You",
          text: "Draft 4 LinkedIn/FB posts. Lead Bean Station, then Newport, Jefferson City, Johnson City. Clinical voice. Do not publish.",
        },
        {
          who: "Bot",
          text: "4 drafts ready with clinic tags and suggested images. Waiting for edit + publish approval.",
        },
        {
          who: "You",
          text: "Approve posts 1–3. Kill post 4. After FB publish, syndicate 1–3 via Social Media Post All — LinkedIn as company Page, not Nextdoor.",
        },
      ],
      why: "Draft → human edit → publish → syndicate. Bots never skip the human publish gate.",
    },
    {
      id: "ops",
      tag: "Ops / Clinical",
      title: "Unsigned POC backlog before it stalls visits",
      situation:
        "Clinic leads report notes piling up. Leadership needs a clean chase path without chart writes by the bot.",
      bot: "Prompt EMR Night Shift",
      steps: [
        {
          who: "You",
          text: "Work only Documents > Unsigned. Re-fax day 10/20, then phone escalate. Flag any chart write for human approval. Aggregates only in the digest.",
        },
        {
          who: "Bot",
          text: "14 unsigned. 6 at day-10 re-fax, 2 ready for phone escalate. No chart writes made.",
        },
        {
          who: "You",
          text: "Proceed with re-fax and phone escalate per SOP. Ask Process Documenter to refresh the POC Signature Chase SOP if anything drifted.",
        },
      ],
      why: "Lane + SOP + no silent chart writes. Ops gets motion without bots becoming clinicians.",
    },
    {
      id: "cos",
      tag: "Owner / Ops",
      title: "Something landed in the wrong place",
      situation:
        "A physician newsletter idea, a denial question, and a vendor quote all hit the same Teams thread.",
      bot: "Chief of Staff",
      steps: [
        {
          who: "You",
          text: "Triage this thread. Content → Social Media. Denial question → Denial Management. Vendor quote → Vendor Savings. Status report only in CoS. Never approve or publish from here.",
        },
        {
          who: "Bot",
          text: "Routed three ways. Denial Management has the claim question. Social Media drafting newsletter angle. Vendor Savings holding contact until your go.",
        },
        {
          who: "You",
          text: "Good. I’ll approve inside those bot threads, not here.",
        },
      ],
      why: "CoS routes. Approvals stay in specialist threads so audit trails and lane rules survive.",
    },
  ],

  promptBank: [
    {
      bad: "Can you handle denials today?",
      good: "Build Thursday’s appeal worklist for denials over $1k after Wednesday’s AR scan. Packets stay draft-only. No payer email until I green-light.",
      tip: "Name the bot lane, threshold, and draft vs send.",
    },
    {
      bad: "What’s going on with cash?",
      good: "Give me cash, labor ratio, DSCR, and the one denial pattern that actually moved this week. Invent no balances.",
      tip: "Ask for the scoreboard + one insight, and ban invented numbers.",
    },
    {
      bad: "Post something for the clinics.",
      good: "Draft 3–5 LinkedIn/FB posts for Bean Station, Newport, then Jefferson City. Clinical voice. Do not publish.",
      tip: "Clinic rotation + draft-only beats vague ‘post something’.",
    },
    {
      bad: "Follow up on that email.",
      good: "Before treating this as still owed, check Sent at jblack@tristarpt.com. If unreplied, draft a 3-line reply — do not send.",
      tip: "Sent-folder rule kills false open work.",
    },
    {
      bad: "Keep reminding me about the checking balance.",
      good: "Do not re-ask the checking-balance sticky unless the cash picture changes.",
      tip: "Sticky discipline is a feature. Use it.",
    },
    {
      bad: "Make a new bot for remits.",
      good: "Use Overnight + Remittance Digest. Do not invent an extra RCM seat. Summarize the morning package through Multi-Bot Orchestration.",
      tip: "Five RCM seats only. Route before you spawn.",
    },
    {
      bad: "Clean up Outlook however you want.",
      good: "Show the full proposed Archive/unsubscribe list first. Never delete, unsubscribe, or send without explicit approval.",
      tip: "Mail bots propose; leaders dispose.",
    },
    {
      bad: "Tell credentialing to nag everyone.",
      good: "Weekly BCBS/CPR/CAQH due-soon from Therapist Roster. Exclude Jordan and Morgan from pings.",
      tip: "Audience filters prevent owner noise.",
    },
  ],

  deptPromptsMeta: {
    updated: "2027-01-02",
    cadenceDay: "Mondays",
    ownerBot: "Chief of Staff",
  },

  deptPrompts: [
    {
      id: "owner",
      label: "Owner / Exec",
      blurb:
        "One decision surface for cash, risk, VIP mail, and approvals. Sticky items stay held unless the picture changes.",
      prompts: [
        { title: "Morning clear", bot: "Weekday Owner Brief", prompt: "What needs a human yes before 9am — cash, VIP mail, and material denials — and hold every sticky item unless the cash or risk picture changed?" },
        { title: "Needs-you digest", bot: "Channel Digest", prompt: "Give me a needs-you-first digest for Teams and Outlook. Check Sent at jblack@tristarpt.com first and skip anything already answered." },
        { title: "VIP reply draft", bot: "VIP Mail", prompt: "Check Sent at jblack@tristarpt.com first. If this VIP is still unreplied, draft a 3-line reply — do not send." },
        { title: "Thread triage", bot: "Chief of Staff", prompt: "Triage this thread: route content to Social Media, denials to Denial Management, and vendor quotes to Vendor Savings. Status report only here — never approve or publish from CoS." },
        { title: "Material denial call", bot: "Denial Management", prompt: "Green-light coding review then appeal on this >$1k denial. Hold the write-off. Do not email the payer until I approve the final packet." },
        { title: "Payment deltas", bot: "Payment Watch", prompt: "Paid invoice [invoice number] — stop re-flagging it. Give me 4pm payment deltas only." },
        { title: "Deadline watch", bot: "Deadline & Obligations Bot", prompt: "Which lease, insurance, loan, or payer notice windows close this quarter? Flag auto-renew deadlines early." },
        { title: "Inbox hygiene", bot: "Owner Inbox", prompt: "Show the full proposed Archive/unsubscribe list above seq 109 first. Never permanently delete, unsubscribe, or touch the billing mailbox." },
        { title: "Roster cap check", bot: "Roster", prompt: "Are we over the 50-bot cap, and which unfinished shells or duplicate bots should I cut? Recommend only — I’ll remove them in the sidebar." },
        { title: "Weekly decisions", bot: "Knowledge Log", prompt: "What decisions, shipped work, and standing preferences changed this week? No secrets, PHI, customer data, or private messages." },
      ],
    },
    {
      id: "finance",
      label: "Finance / RCM",
      blurb:
        "Cash and margin leadership: five RCM seats, draft-only payer work, and numbers bots must never invent.",
      prompts: [
        { title: "Overnight recovery", bot: "Overnight", prompt: "What’s new recovered overnight? List unmatched Letter IDs and any positive WO PLBs. Queue only — no Prompt post, no mail, no payer contact." },
        { title: "RCM morning package", bot: "Multi-Bot Orchestration", prompt: "Give me the RCM morning package for the 8:30 brief across the five RCM seats only. Cite the fleet — do not re-pull PLB or invent extra seats." },
        { title: "Exception flags", bot: "Remittance Digest", prompt: "Flag underpay, write-off, and timed-units versus minutes exceptions from Overnight’s queue. Escalate coding issues — do not duplicate the 7am digest." },
        { title: "Appeal worklist", bot: "Denial Management", prompt: "Build Thursday’s appeal worklist for denials over $1k from Wednesday’s AR scan. Packets stay draft-only — no payer email until green-lit." },
        { title: "CFO scoreboard", bot: "Tristar CFO", prompt: "Weekly scoreboard: cash, labor ratio, DSCR, and the one denial pattern that actually moved this week. Invent no balances — flag unknowns." },
        { title: "AR aging narrative", bot: "Financial Ops", prompt: "Give me this week’s AR aging narrative versus last week by bucket and payer. Aggregates only — no patient names or PHI." },
        { title: "EBITDA levers", bot: "EBITDA Analyst", prompt: "EBITDA levers this week: show rate, visits per hour, payer yield, and labor ratio. Labor target is 50–55% — call out the exact problem line if we are near 58%." },
        { title: "Relapse watch", bot: "Exception", prompt: "Page only if a tracked denial pattern relapses toward threshold or AR goes silent. No routine BI dump." },
        { title: "Contract renewals", bot: "Payer Contracts", prompt: "Monthly contract digest: flag renewals inside 30 days or past due only. Never invent dates, and do not ping UHC — we are not in-network with UHC." },
        { title: "Spend savings", bot: "Vendor Savings", prompt: "Surface evidence-backed SAVE findings only for clinic leads. Hold all vendor contact until Jordan gives the go-ahead." },
      ],
    },
    {
      id: "billing",
      label: "Billing",
      blurb:
        "Day-to-day claim and remit execution. Queue and draft work only — humans post, resubmit, and contact payers.",
      prompts: [
        { title: "Claim scrub queue", bot: "CRM", prompt: "Run today’s claim-scrub hygiene pass: show ready-to-bill claims with missing charges, demographics, or authorization issues by clinic. Hold incomplete claims from billing." },
        { title: "Unmatched remits", bot: "Overnight", prompt: "What’s new recovered overnight? List unmatched Letter IDs and positive WO PLBs. Queue only — do not post to Prompt, send mail, or contact payers." },
        { title: "Denial worklist by payer", bot: "Denial Management", prompt: "Build today’s denial worklist grouped by payer and root cause, largest dollars first, with a draft next step for each. Packets stay draft-only." },
        { title: "Timely-filing watch", bot: "Denial Management", prompt: "List claims approaching timely-filing limits in the next 30 days by payer, largest dollars first. Aggregates in chat — worklist stays in Prompt, no PHI here." },
        { title: "Payment variance flags", bot: "Remittance Digest", prompt: "Flag underpayments, write-offs, and timed-units versus minutes exceptions from the latest remittances, with dollar impact by payer. Escalate coding issues." },
        { title: "90+ day AR focus", bot: "Financial Ops", prompt: "Show 90+ day AR by payer and clinic with the top drivers and draft follow-up steps. Aggregates only — no patient names." },
        { title: "Appeal packets", bot: "Denial Management", prompt: "Draft appeal packets for the top 5 denials over $1k: root cause, supporting records checklist, and draft letter. Do not send to payers." },
        { title: "Corrected claims", bot: "Denial Management", prompt: "Prepare corrected-claim packets for the coding errors you flagged today. Draft only — I will approve any resubmission or payer contact." },
        { title: "Unbilled visits sweep", bot: "CRM", prompt: "List unbilled or held visits older than 3 days by clinic and reason, then draft the clean-up worklist. Do not bill anything." },
        { title: "Friday billing closeout", bot: "Multi-Bot Orchestration", prompt: "Friday billing closeout across the five RCM seats: unbilled holds, unmatched letters, denial drafts awaiting approval, and cash recovered. Nothing posted to Prompt." },
      ],
    },
    {
      id: "referral",
      label: "Referral Department",
      blurb:
        "Every referral tracked from intake to arrival: complete packets, verified benefits, scheduled fast, nothing stalled silently.",
      prompts: [
        { title: "Intake completeness", bot: "CRM", prompt: "Show new referrals by clinic that are missing diagnosis/orders, demographics, or insurance. Counts in chat, worklist in Prompt — no PHI in the summary." },
        { title: "Stalled referrals", bot: "CRM", prompt: "List referrals untouched for more than 2 business days by clinic and referring source, oldest first, with the likely blocker for each." },
        { title: "Missing-info chase drafts", bot: "CRM", prompt: "Draft referring-office follow-ups for incomplete referrals, naming exactly what is missing. Hold every send for human approval." },
        { title: "Verify before scheduling", bot: "CRM", prompt: "Flag referrals not yet benefit- and authorization-verified so they are not scheduled blind. Show the verification worklist by clinic." },
        { title: "Unscheduled referrals", bot: "CRM", prompt: "List verified referrals still unscheduled after 3 days, largest access risk first, and draft the scheduling worklist. Do not contact patients." },
        { title: "Referral funnel", bot: "Bi Reporting", prompt: "This week’s referral funnel by clinic: received, verified, scheduled, arrived. Show counts and conversion, and call out the biggest drop-off." },
        { title: "Top referral sources", bot: "Bi Reporting", prompt: "Referrals and arrivals by referring provider/source this month versus last month, by clinic. Facts only — no invented rankings." },
        { title: "Urgent handoff", bot: "Chief of Staff", prompt: "Route any clinically urgent referral question straight to the clinical lead now. You must not triage clinically — just flag, route, and confirm receipt." },
        { title: "New provider welcome packet", bot: "CRM", prompt: "Draft a welcome packet for a new referring office: how to refer, what we need, insurance steps, and clinic contacts. Hold for human approval before sending." },
        { title: "Friday referral closeout", bot: "Chief of Staff", prompt: "Friday referral closeout: backlog counts by clinic, stalled items with owners and next steps, and anything to escalate Monday 8am." },
      ],
    },
    {
      id: "frontdesk",
      label: "Front Desk",
      blurb:
        "A smooth front door for all 8 clinics: verified, ready patients and a clean schedule — humans handle every patient conversation.",
      prompts: [
        { title: "Morning readiness", bot: "CRM", prompt: "Morning front-door snapshot by clinic: unverified benefits, incomplete registrations, and authorization risks for today’s schedule. Staff worklist only, no PHI in chat." },
        { title: "Check-in fixes", bot: "CRM", prompt: "List today’s arrivals likely to stall check-in — missing insurance, ID, forms, or demographics — so front desk can fix them before the visit." },
        { title: "Today’s schedule picture", bot: "Bi Reporting", prompt: "Today by clinic: scheduled, arrived, late, and no-shows so far. Define arrival_rate before calling any clinic a problem." },
        { title: "Fill open slots", bot: "CRM", prompt: "Build a waitlist outreach list for open slots in the next 48 hours by clinic. Humans make every patient contact — draft talk tracks only." },
        { title: "Reminder drafts", bot: "CRM", prompt: "Draft appointment reminder and no-show rebooking messages from approved templates for today’s list. Hold all sends for human approval." },
        { title: "Collect-at-check-in flags", bot: "CRM", prompt: "Flag visits where a copay or estimate should be handled at check-in, with a short approved talk track. Humans handle every money conversation." },
        { title: "Unworked tasks", bot: "CRM", prompt: "Show the oldest unworked front-desk tasks and messages by clinic with a proposed owner and next step for each. No patient details in the summary." },
        { title: "First-visit readiness", bot: "CRM", prompt: "List first visits in the next 2 days missing forms, insurance, or authorization verification so tomorrow does not stall at the desk." },
        { title: "Arrival bottlenecks", bot: "Bi Reporting", prompt: "Where are check-in bottlenecks by clinic and time of day this week? Aggregates only, and define every metric you use." },
        { title: "End-of-day closeout", bot: "Chief of Staff", prompt: "End-of-day front-desk closeout: unresolved check-ins, tomorrow’s unverified list, and staffing gaps by clinic for the morning huddle." },
      ],
    },
    {
      id: "ops",
      label: "Ops / Clinical",
      blurb:
        "Clinic hygiene and clinical throughput: unsigned work, expiring auths, documentation gaps, and SOPs leaders can enforce.",
      prompts: [
        { title: "Unsigned POC chase", bot: "Prompt EMR Night Shift", prompt: "Work only Documents > Unsigned. Re-fax at day 10 and day 20, then phone escalate. Flag any chart write for human approval — aggregates only in the digest." },
        { title: "Expiring auths", bot: "Prompt EMR Night Shift", prompt: "List authorizations expiring in the next 14 days by clinic so teams can act before visits stall. Flag chart writes for approval." },
        { title: "Daily BI scorecard", bot: "Bi Reporting", prompt: "Weekday BI scorecard: volume, collections, denials, and clinic outliers. Define arrival_rate before escalating underperformance." },
        { title: "Charge-capture gaps", bot: "CRM", prompt: "Show charge-capture and documentation gaps by clinic that could stall billing, with the owner and next step for each. No PHI in summaries." },
        { title: "Soft-collections outliers", bot: "Bi Reporting", prompt: "Which clinics had the biggest soft-collections or copay-capture drop this week? Aggregates only — no PHI." },
        { title: "Credentialing due-soon", bot: "Credentialing", prompt: "Weekly BCBS, CPR, and CAQH due-soon list from Therapist Roster. Ops-only — exclude Jordan and Morgan from pings." },
        { title: "RTM Friday brief", bot: "RTM Billing", prompt: "Friday RTM brief: activity, coverage, and billed versus collected by clinic and provider. Aggregates only — never enroll or bill patients." },
        { title: "Visit and labor snapshot", bot: "Tristar MCP Bot", prompt: "Visits and labor by clinic for this week versus last week. Lookup only — do not write schedules." },
        { title: "SOP refresh", bot: "Process Documenter", prompt: "Refresh the [workflow name] SOP from how clinics actually work today: triggers, steps, owners, and escalation. Draft only for leader approval." },
        { title: "Bottleneck routing", bot: "Chief of Staff", prompt: "Route this clinic bottleneck to CRM and Process Documenter and bring back a 3-bullet status only. Approvals happen in the specialist threads." },
      ],
    },
    {
      id: "marketing",
      label: "Marketing / Growth",
      blurb:
        "Draft everywhere, publish nowhere alone. Rotate clinics, keep the clinical voice, and clear every publish with a human.",
      prompts: [
        { title: "Weekly social batch", bot: "Social Media", prompt: "Draft 3–5 LinkedIn/Facebook posts for this week. Rotate Bean Station, Newport, then Jefferson City. Keep a clinical voice and do not publish." },
        { title: "Syndication", bot: "Social Media Post All", prompt: "Syndicate this approved Facebook post to LinkedIn (company Page), Instagram, TikTok, Google Business Profile, and YouTube @tristarpt — skip Nextdoor." },
        { title: "YouTube plan", bot: "YouTube Growth", prompt: "Plan 1 long-form video and 2 Shorts this week for @tristarpt focused on RC/TKA recovery in a clinical voice. Draft titles and outlines only." },
        { title: "SEO & NAP audit", bot: "Website & SEO Bot", prompt: "Audit tristarpt.com NAP consistency, clinic hours, and footer tel: links across all 8 East Tennessee locations. Report mismatches only." },
        { title: "Occ Med prospects", bot: "Occ Med Research", prompt: "Find Workers’ Comp and Occ Med employer prospects near Morristown first, Maryville second. Include public HR or safety contacts where available." },
        { title: "Competitor pulse", bot: "Stalk Bot", prompt: "Run a competitor dossier pulse on our East Tennessee PT shortlist. Facts only — no invented rankings or claims." },
        { title: "Specialty series", bot: "Social Media", prompt: "Draft a 3-post educational series on [Dry Needling / Pelvic Floor / Vestibular / Sports Rehab] for [clinic]. Clinical voice, draft-only — do not publish." },
        { title: "Review repurpose", bot: "Social Media", prompt: "Turn approved, de-identified patient win themes into 2 Facebook graphics and 1 LinkedIn post. No PHI, and do not publish." },
        { title: "Event promo pack", bot: "Social Media", prompt: "Draft captions and a Short/Reel script for [event] at Tristar [clinic]. Prepare copy only — wait for human publish approval." },
        { title: "Friday content status", bot: "Chief of Staff", prompt: "Friday 4pm content status across Social Media, YouTube Growth, and Website & SEO Bot: drafted, waiting on approval, and shipped." },
      ],
    },
    {
      id: "hr",
      label: "HR",
      blurb:
        "People-operations support only: bots draft checklists, trackers, and summaries — humans make every hiring, pay, and personnel decision.",
      prompts: [
        { title: "License & cert due-soon", bot: "Credentialing", prompt: "Weekly due-soon list for TN licenses, BCBS, CPR, and CAQH from Therapist Roster, by clinic. HR/ops only — exclude Jordan and Morgan from pings." },
        { title: "Hiring pipeline", bot: "Chief of Staff", prompt: "From the candidate list I paste below (initials only), summarize by role, clinic, and stage, and draft next follow-up steps. Do not contact candidates or make hiring recommendations." },
        { title: "Job post draft", bot: "Process Documenter", prompt: "Draft a job post and structured interview scorecard for [role] at [clinic]. Hold publishing and all candidate contact for human approval." },
        { title: "Onboarding checklist", bot: "Process Documenter", prompt: "Draft a 30/60/90-day onboarding checklist for a new [role]: systems access, shadowing, compliance tasks, and owners for each step. Draft only." },
        { title: "Compliance training tracker", bot: "Credentialing", prompt: "Show overdue or incomplete staff trainings by clinic as counts only, and draft a reminder for clinic leads. Hold sends for human approval — no sensitive details in chat." },
        { title: "Staffing gaps", bot: "Tristar MCP Bot", prompt: "Headcount, open roles, and visit demand by clinic this week. Flag understaffed clinics with aggregates only — no personnel recommendations." },
        { title: "PTO coverage watch", bot: "Chief of Staff", prompt: "Summarize upcoming PTO by clinic as dates and counts only (no reasons), flag coverage gaps, and route the plan to clinic leads for approval." },
        { title: "File completeness audit", bot: "Chief of Staff", prompt: "From the file checklist I paste below (no names), count missing documents and signatures by type and clinic. No sensitive contents in the summary." },
        { title: "Review packet drafts", bot: "Chief of Staff", prompt: "Draft performance-review packet outlines from documented goals and metrics only. Managers complete and decide — bots make no ratings or recommendations." },
        { title: "Handbook SOP drafts", bot: "Process Documenter", prompt: "Turn [policy or handbook update] into a clean staff SOP draft with effective steps and owners. Hold publishing for leader approval." },
      ],
    },
  ],

  weekPlan: [
    {
      day: "Mon",
      items: [
        "CFO scoreboard (cash, labor, DSCR)",
        "Research payer-policy delta",
        "Social Media draft batch",
        "YouTube growth plan",
      ],
    },
    {
      day: "Tue",
      items: [
        "Outlook Cleanout proposals (show full list)",
        "Credentialing due-soon skim",
        "CRM hygiene snapshot",
      ],
    },
    {
      day: "Wed",
      items: [
        "AR / Denials aging scan",
        "Feed Thursday appeal worklist",
        "Vendor / payment deltas only",
      ],
    },
    {
      day: "Thu",
      items: [
        "Denial Management appeal drafts",
        "Financial Ops AR aging narrative",
        "Owner decisions on >$1k packets",
      ],
    },
    {
      day: "Fri",
      items: [
        "RTM Billing weekly brief",
        "CoS content status (~4pm)",
        "Clear leftover approvals before weekend",
      ],
    },
    {
      day: "Month",
      items: [
        "1st: Payer Contracts digest + Subscriptions Cleanout",
        "8th: CFO P&L close",
        "As needed: Roster cap / unfinished shell cuts",
      ],
    },
  ],

  principles: [
    {
      num: "01",
      title: "One decision surface",
      body: "Owner Brief and Chief of Staff collect the yes/no list. Specialists go deep. Do not run five parallel inboxes.",
    },
    {
      num: "02",
      title: "Draft ≠ done",
      body: "Appeals, payer mail, bank outreach, social posts, deletes, cancels, and vendor changes wait for an explicit yes.",
    },
    {
      num: "03",
      title: "Lanes beat sprawl",
      body: "RCM has five seats only. Cap the roster near 50. Merge or cut unfinished shells instead of inventing twins.",
    },
    {
      num: "04",
      title: "No sticky nagging",
      body: "If you skipped or declined an item, bots should hold it until the picture changes. Say “paid” or “hold” once.",
    },
    {
      num: "05",
      title: "Check Sent first",
      body: "Before treating email as still owed, check jblack@tristarpt.com Sent. Drafts are not replies.",
    },
    {
      num: "06",
      title: "Durable over chat",
      body: "Decisions and standing prefs live in the grok-bot knowledge log. Chat memory dies with the thread.",
    },
  ],

  antipatterns: [
    {
      title: "Duplicate bots for one job",
      body: "Two digests for the same remittance queue create noise and double work. Cut the twin.",
      example: "Wrong: stand up ‘Remit Alerts 2’. Right: keep Overnight + Remittance Digest lanes.",
    },
    {
      title: "Inventing seats or numbers",
      body: "Never invent extra RCM bots, balances, runway, DSCR, or contract dates. Flag unknowns.",
      example: "Wrong: ‘DSCR is fine.’ Right: ‘DSCR unknown — need CFO pull, do not invent.’",
    },
    {
      title: "Acting without approval",
      body: "Publishing, payer contact, PMS posts, deletes, and cancellations are human actions.",
      example: "Wrong: bot emails the payer. Right: ‘Appeal drafted. Awaiting green-light to send.’",
    },
    {
      title: "Crossing lanes",
      body: "Overnight does not post to PMS. Owner Inbox is not the billing mailbox. Exception is not BI.",
      example: "Wrong: Overnight posts ERA to Prompt. Right: queue + digest only.",
    },
    {
      title: "Trusting bad metrics blindly",
      body: "Arrival-rate underperformance and some “Payment Failed” labels can mislead. Ask for the definition.",
      example: "Wrong: ‘All 8 clinics are in crisis.’ Right: ‘Define arrival_rate before we escalate.’",
    },
    {
      title: "Credentialing noise",
      body: "Do not ping Jordan or Morgan on therapist expiration lists meant for ops.",
      example: "Wrong: owner ping on CPR expiry. Right: ops-only due-soon list.",
    },
  ],

  bots: [
    { name: "Weekday Owner Brief", lane: "Owner", audience: "owner", purpose: "Cash-first 8:30am owner brief. Sticky-item discipline. Cites the RCM fleet.", example: "Green-light coding review then appeal on this $1k+ denial.", copy: "What needs a human yes before 9am — cash, VIP, material denials — and hold every sticky unless the picture changed?" },
    { name: "Channel Digest", lane: "Owner", audience: "owner,ops", purpose: "Weekday ~8:02am Teams + Outlook digest with needs-you first.", example: "Surface Amazon approvals, callback worklist, payment method failures.", copy: "Needs-you first digest for Teams + Outlook. Skip anything already answered in Sent." },
    { name: "Chief of Staff", lane: "Owner", audience: "owner,ops", purpose: "Teams CoS intake, triage, routing. Never approve/publish/create bots alone.", example: "Route this to Denial Management and hold publishing.", copy: "Triage this thread. Route content to Social Media, denials to Denial Management. Status only here — never approve or publish from CoS." },
    { name: "VIP Mail", lane: "Owner", audience: "owner,finance", purpose: "Instant watch on counsel/bank VIP senders across Inbox, Junk, Clutter.", example: "Ping arrival, one unread re-ping, one 5pm unreplied remind.", copy: "VIP arrived from counsel/bank. Draft a 3-line reply after checking Sent. Do not send." },
    { name: "Owner Inbox", lane: "Owner", audience: "owner", purpose: "Owner mailbox hygiene. Archive/SharePoint — never permanent delete.", example: "Propose Archive rules above seq 109.", copy: "Propose Archive rules above seq 109. Never permanently delete. Billing mailbox is out of lane." },
    { name: "Payment Watch", lane: "Owner", audience: "owner,finance", purpose: "8am and 4pm payment/invoice digests, not constant pings.", example: "Stop re-flagging invoices once marked paid.", copy: "Paid invoice #13659 — stop re-flagging. 4pm digest deltas only." },
    { name: "Tristar CFO", lane: "Finance", audience: "owner,finance", purpose: "Cash / P&L / labor / DSCR scoreboard and escalations.", example: "Weekly scoreboard Mon 8am. Monthly P&L close on the 8th.", copy: "Weekly scoreboard: cash, labor ratio, DSCR, and the one denial pattern that moved. Invent no balances." },
    { name: "Overnight", lane: "RCM", audience: "finance,ops,owner", purpose: "ERA/EOB/PLB 6am queue + 7am remittance digest. Never posts to PMS.", example: "What’s new recovered overnight? Queue only.", copy: "What’s new recovered overnight? List unmatched Letter IDs. Queue only — no Prompt post, no mail, no payer contact." },
    { name: "Remittance Digest", lane: "RCM", audience: "finance,clinical,ops", purpose: "Underpay / write-off / coding exception flags after Overnight.", example: "Escalate timed-units vs minutes to coding.", copy: "Flag underpay / WO / timed-units exceptions from Overnight’s queue. Escalate coding issues — do not duplicate the 7am digest." },
    { name: "Denial Management", lane: "RCM", audience: "finance,clinical", purpose: "Root-cause and draft appeals for material denials. Draft-only.", example: "Thursday 9am appeal worklist after Wednesday AR scan.", copy: "Build Thursday’s appeal worklist for denials over $1k after Wednesday’s AR scan. Packets stay draft-only." },
    { name: "Financial Ops", lane: "RCM", audience: "finance,owner", purpose: "AR aging narrative and remit recon. Aggregates only.", example: "Weekly AR aging narrative vs last week.", copy: "Weekly AR aging narrative vs last week. Aggregates only — no patient names." },
    { name: "Exception", lane: "RCM", audience: "finance,ops", purpose: "Sparse threshold alerts only — spikes, drops, silent AR.", example: "Page only if a tracked denial pattern relapses.", copy: "Page only if a tracked denial pattern relapses toward threshold. No routine BI dump." },
    { name: "Multi-Bot Orchestration", lane: "RCM", audience: "owner,finance,ops", purpose: "Morning RCM fleet summary. Enforces the five-seat lane bible.", example: "Give me the RCM morning package for the 8:30 brief.", copy: "RCM morning package for the 8:30 brief across the five seats only. Cite fleet — don’t re-pull PLB." },
    { name: "Tristar MCP Bot", lane: "Finance", audience: "ops,finance", purpose: "First stop for visits, labor, AR, collections via tristar-mcp.", example: "Look up collections. Do not write schedule or bank feeds.", copy: "Look up visits, labor, AR, and collections. Draft/lookup only — do not write schedule, rent, or bank feeds." },
    { name: "Bi Reporting", lane: "Ops", audience: "ops,finance,owner", purpose: "Weekday 7am Prompt BI scorecard: volume, collections, denials, outliers.", example: "Don’t treat arrival_rate as an 8-clinic crisis.", copy: "Weekday BI scorecard. Define arrival_rate before escalating clinic underperformance." },
    { name: "CRM", lane: "Ops", audience: "ops,clinical", purpose: "PromptEMR hygiene: benefits, rejections, tasks, auth, charge capture.", example: "Hygiene snapshot: unverified walk-ins and charge-capture gaps.", copy: "Hygiene snapshot: unverified benefits, rejections, auth risk, and charge-capture gaps that can stall next week." },
    { name: "Credentialing", lane: "Clinical", audience: "ops,clinical", purpose: "Due-soon from Therapist Roster. Exclude Jordan/Morgan from pings.", example: "Weekly BCBS/CPR/CAQH due-soon list.", copy: "Weekly BCBS/CPR/CAQH due-soon from Therapist Roster. Exclude Jordan and Morgan from pings." },
    { name: "Prompt EMR Night Shift", lane: "Clinical", audience: "clinical,ops", purpose: "Overnight expiring auths and POC signature chase.", example: "Unsigned tab only; re-fax day 10/20 then phone escalate.", copy: "Work only Documents > Unsigned. Re-fax day 10/20, then phone escalate. Flag chart writes for approval." },
    { name: "Payer Contracts", lane: "Finance", audience: "finance,ops", purpose: "SharePoint Payer Contract Master renewals. Draft-only.", example: "Monthly digest on the 1st; due-soon if inside 30 days.", copy: "Monthly digest on the 1st. Due-soon only if inside 30 days or past due. Never invent dates. We are not in-network with UHC — don’t ping UHC." },
    { name: "RTM Billing", lane: "Clinical", audience: "clinical,finance", purpose: "Friday RTM brief. Never enroll or bill patients.", example: "Weekly RTM aggregates by clinic and provider.", copy: "Friday RTM brief: activity, coverage, billed vs collected by clinic/provider. Never enroll or bill." },
    { name: "Social Media", lane: "Marketing", audience: "marketing,owner", purpose: "Mon 8am 3–5 LinkedIn/FB drafts with clinic rotation. Never publish.", example: "Next batch: Bean Station, Newport, Jefferson City.", copy: "Draft 3–5 LinkedIn/FB posts. Lead Bean Station, Newport, Jefferson City. Clinical voice. Do not publish." },
    { name: "Social Media Post All", lane: "Marketing", audience: "marketing", purpose: "Syndicate approved FB posts to other channels (not Nextdoor).", example: "Publish LinkedIn as company Page; YouTube as @tristarpt.", copy: "Syndicate this approved FB post to LinkedIn Page, IG, TikTok, GBP, YouTube @tristarpt — not Nextdoor." },
    { name: "YouTube Growth", lane: "Marketing", audience: "marketing,clinical", purpose: "Grow @tristarpt for RC/TKA content. Draft-only.", example: "1 long-form + 2 Shorts/week in clinical voice.", copy: "Plan 1 long-form + 2 Shorts this week for RC/TKA. Draft titles and outlines only." },
    { name: "Website & SEO Bot", lane: "Marketing", audience: "marketing", purpose: "tristarpt.com SEO and NAP baseline checks.", example: "Audit footer tel: links and clinic NAP consistency.", copy: "Audit tristarpt.com NAP and footer tel: links across all 8 clinics. Report mismatches only." },
    { name: "Stalk Bot", lane: "Marketing", audience: "marketing,owner", purpose: "Competitor dossiers across the local PT landscape.", example: "First pulse on the competitor shortlist.", copy: "First pulse dossier on the competitor shortlist. Facts only — no invented rankings." },
    { name: "Occ Med Research", lane: "Marketing", audience: "marketing,clinical", purpose: "Workers’ comp employer prospects near clinics.", example: "Prioritize Morristown over Maryville for WC growth.", copy: "Find WC/Occ Med employer prospects near Morristown first, Maryville second. Include HR/safety contacts when public." },
    { name: "Bot Manager", lane: "Meta", audience: "owner", purpose: "Interview → draft instructions → confirm → CreateAgent.", example: "Stand up a specialist only after explicit yes.", copy: "Interview me for a new specialist. Draft instructions/schedule/connections. Do not CreateAgent until I confirm. Never delete without my say-so." },
    { name: "Roster", lane: "Meta", audience: "owner", purpose: "Keep the roster near the 50-slot cap. Recommends cuts; never deletes.", example: "Are we over cap, and what’s the cut list?", copy: "Roster cap check. Recommend unfinished shells to cut. Do not delete — I’ll remove via sidebar." },
    { name: "Knowledge Log", lane: "Meta", audience: "owner,ops", purpose: "Nightly durable write of decisions, shipped work, prefs.", example: "What standing prefs changed this week?", copy: "What decisions and standing prefs shipped this week? No secrets, customer data, or private messages." },
    { name: "Newest Plugins", lane: "Meta", audience: "owner", purpose: "Weekday top Grok Bot plays briefing for Tristar/JCB.", example: "What are today’s best bot plays with Tristar examples?", copy: "Top Grok Bot plays today with Tristar/JCB examples I can actually run." },
    { name: "Deadline & Obligations Bot", lane: "Owner", audience: "owner,finance,ops", purpose: "Lease, insurance, loan, sale, and payer deadline register.", example: "What notice windows close this quarter?", copy: "Which lease/insurance/loan/payer notice windows close this quarter? Flag Morristown lease auto-renew timing." },
    { name: "Vendor Savings", lane: "Finance", audience: "finance,ops", purpose: "Spend savings findings for clinic leads. Jordan gates vendor contact.", example: "Evidence-backed SAVE only on phone stack comparisons.", copy: "Evidence-backed SAVE findings only. Message clinic leads; wait for my go before vendor contact." },
    { name: "EBITDA Analyst", lane: "Finance", audience: "owner,finance", purpose: "EBITDA levers: show rate, visits/hour, payer yield, labor ratio.", example: "Labor target 50–55%; call out the problem line.", copy: "EBITDA levers this week. Labor target 50–55% — call out the problem line if we’re near 58%." },
    { name: "Process Documenter", lane: "Ops", audience: "ops,clinical", purpose: "Turn working practice into SOPs leaders can enforce.", example: "Document POC chase from Documents > Unsigned only.", copy: "Document POC Signature Chase SOP: work only from Documents > Unsigned. Note day 10/20 re-fax then phone escalate." },
  ],
};
