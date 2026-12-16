/*
  PORTFOLIO: the only place card content lives.

  Required fields: id, title, summary (40 words max), link, tools
  Optional fields: date (shown as "Date: ..."), image + imageAlt (alt required when image is set),
                   howMadeLink (relative path to a one-page PDF in how-made/)

  Order: the three takeaway projects first, then the earlier assignments.
*/

const PORTFOLIO = [
  {
    id: "a4",
    title: "A4: Value Tracker and Escalation Agent",
    date: "December 2026",
    summary: "Built a currency value tracker and a second agent that drafts a memo when a trigger fires and sends it only after my approval. Tested four cases in test mode; all four matched what I expected.",
    image: "a4-tests.png",
    imageAlt: "Test results table with four escalation agent test cases: approved memo, one condition met, duplicate skipped, and a reply from a non-approver ignored. All four are marked Pass.",
    link: "artifacts/A4_Value_Tracker.pdf",
    howMadeLink: "how-made/a4-value-tracker.pdf",
    tools: "Claude Cowork, Claude Opus 5.5, AgentMail, European Central Bank daily rates"
  },
  {
    id: "lab6",
    title: "Lab 6: Alert Tracker",
    date: "November 2026",
    summary: "Built a scheduled Claude Cowork task that checks Microsoft, Apple, and CISA each morning and emails a one-page summary of new security updates. I checked 15 fields against vendor pages; 13 matched.",
    image: "lab6-verification.png",
    imageAlt: "Verification log table comparing tracker output with vendor pages for Windows and iOS updates. The Windows 11 26H2 release date and severity rows are marked No with the cause wrong parsing.",
    link: "artifacts/Lab6_Alert_Tracker.pdf",
    howMadeLink: "how-made/lab6-alert-tracker.pdf",
    tools: "Claude Cowork, Claude Opus 5.5, AgentMail, Microsoft MSRC, Apple, and CISA data"
  },
  {
    id: "lab5",
    title: "Lab 5: Prompt Library",
    date: "November 2026",
    summary: "Built and tested a library of seven healthcare office prompts on synthetic documents. Logged 18 tests against five success criteria, then rewrote the P06 prompt after Claude used the wrong status labels.",
    image: "lab5-library.png",
    imageAlt: "Prompt summary table listing prompts P01 to P07 with category, version, logged test results, and library status. P06 shows 1 Pass and 2 Partial; every other prompt shows only Pass.",
    link: "artifacts/Lab5_Prompt_Library.pdf",
    howMadeLink: "how-made/lab5-prompt-library.pdf",
    tools: "Claude Opus 5.5, Excel, Claude Code (peer test)"
  },
  {
    id: "a2",
    title: "A2: AI Adoption Study",
    date: "October 6, 2026",
    summary: "Researched the electricity cost of AI using Ireland's Central Statistics Office and IEA data. Built a chart and two-slide deck showing data centres rose from 5% to 23% of Ireland's metered electricity (2015-2025).",
    image: "a2-chart.png",
    imageAlt: "Slide titled \"Ireland's data centres now use 23% of its metered electricity, up from 5% in 2015,\" with a bar chart showing data centre electricity use rising from 1,240 GWh in 2015 to 7,663 GWh in 2025.",
    link: "artifacts/A2_AI_Adoption.pdf",
    howMadeLink: "how-made/a2-ai-adoption.pdf",
    tools: "Claude (Research Mode), PowerPoint, CSO Ireland dataset, IEA data"
  },
  {
    id: "lab4",
    title: "Lab 4: Tool Calls, Agents, and the Adaptation Spectrum",
    date: "October 23, 2026",
    summary: "Inspected Claude's Google Drive tool calls, then specified a Cowork task for Q3 2026 help desk tickets, covering duplicates, open tickets, and invalid times. Mapped six scenarios to prompting, RAG, or fine-tuning.",
    image: "lab4-toolcalls.png",
    imageAlt: "Claude Cowork transcript showing three bash commands: loading help desk ticket data with pandas, checking the Word document skill, and building a report with a matplotlib chart.",
    link: "artifacts/Lab4_AI_Tool_Calls.pdf",
    howMadeLink: "how-made/lab4-tool-calls.pdf",
    tools: "Claude, Claude Cowork, Google Drive connector"
  },
  {
    id: "lab3",
    title: "Lab 3: Building a Style Guide with Claude",
    date: "September 24, 2026",
    summary: "Built a reusable Claude Skill for Feel Good Health, a fictional healthcare organization, defining its audience, voice, typography, and colors. Tested whether Claude applied the skill without being told to.",
    image: "lab3-skill.png",
    imageAlt: "Claude Skills page showing the saved feel-good-health-writing-style skill, with a description that applies Feel Good Health's trustworthy, clear, and understanding brand voice to written content.",
    link: "artifacts/Lab3_AI_Style_Guide.pdf",
    tools: "Claude Sonnet 5, Claude Skills"
  },
  {
    id: "lab1",
    title: "Lab 1: Setting Up Claude as a Professional Tool",
    date: "September 4, 2026",
    summary: "Configured Claude as a professional tool: set data boundaries, compared a bare prompt with a structured one, tested Project retrieval on course documents, and verified an AI-generated healthcare statistic against its source.",
    image: "lab1-comparison.png",
    imageAlt: "Table listing three differences between the outputs of a bare prompt and a configured prompt, with each difference attributed to either the prompt or the web search setting.",
    link: "artifacts/Lab1_Claude_Configuration.pdf",
    tools: "Claude Sonnet 5, extended thinking, web search, Claude Projects"
  },
  {
    id: "a1",
    title: "A1: AI Claim Verification",
    date: "September 14, 2026",
    summary: "Used Claude and ChatGPT to research Mercedes-Benz MBUX and checked five AI-generated claims against original sources. Three were confirmed and two were false.",
    image: "a1-verification.png",
    imageAlt: "Claim Verification Log table listing five AI-generated claims, the source checked for each, and its verdict: three confirmed and two false.",
    link: "artifacts/A1_Claim_Verification.pdf",
    tools: "Claude Sonnet 5, ChatGPT"
  },
  {
    id: "lab2",
    title: "Lab 2: AI Limitations",
    date: "September 10, 2026",
    summary: "Tested where Claude falls short: an instruction buried mid-document, three prompt lengths compared by response size, unsupported citations, and recent-event questions with web search turned off.",
    image: "lab2-experiment.png",
    imageAlt: "Table comparing three prompt versions by response length: terse (284 words, 761 tokens), verbose formatted (653 words, 1,799 tokens), and verbose step-by-step (651 words, 1,604 tokens).",
    link: "artifacts/Lab2_AI_Limitations.pdf",
    tools: "Claude Sonnet 5, web search, memory"
  }
];
