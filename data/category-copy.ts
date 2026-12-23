export interface CategoryCopy {
  /** 110–150 word editorial overview shown on the category page. Supports [label](/path) links and **bold**. */
  intro: string;
  whatToLookFor: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const CATEGORY_COPY: Record<string, CategoryCopy> = {
  'image-generation': {
    intro: `AI image generators turn text prompts, sketches or reference images into pictures. The category splits into three practical groups: hosted generators such as Midjourney and DALL-E 3, open models like Stable Diffusion that you can run yourself or through third-party apps, and image features built into design platforms such as Adobe Firefly, Canva AI and Figma AI. There are also niche tools — Ideogram for readable text inside images, Leonardo AI for creative control, Bing Image Creator as a free starting point, and Lensa AI or FaceApp for photo editing and portraits. Choose based on the look you need, how much control you want over composition, and the licence terms for commercial use. Our [AI image generators guide](/guides/ai-image-generators-guide) walks through the trade-offs in detail.`,
    whatToLookFor: [
      { title: 'Output quality for your style', text: 'Test the same realistic, illustrated and text-in-image prompts across candidates before paying.' },
      { title: 'Control and editing', text: 'Look for inpainting, aspect-ratio and style controls if you need precise compositions rather than one-off images.' },
      { title: 'Licensing and commercial use', text: 'Check who owns outputs and whether your plan allows commercial use — rules differ widely between tools and tiers.' },
      { title: 'Resolution and export', text: 'Confirm file size, upscaling options and watermark rules on the plan you would actually use.' },
      { title: 'Cost per usable image', text: 'Credit packs and daily caps matter more than sticker price if you need many attempts per final image.' },
    ],
    faqs: [
      {
        q: 'Which AI image generator is best for beginners?',
        a: `Bing Image Creator is free and simple, DALL-E 3 follows natural-language prompts closely, and Canva AI or Adobe Firefly embed generation in an editor where you can refine the result. Midjourney and Stable Diffusion reward more practice.`,
      },
      {
        q: 'Can I use AI-generated images commercially?',
        a: `It depends on the tool’s terms and your plan. Some services grant commercial rights on paid tiers only; others allow use but restrict certain content. Always read the licence before publishing generated images.`,
      },
    ],
  },
  'video-generation': {
    intro: `AI video tools cover four distinct jobs: generating footage from prompts (Runway, Pika), creating avatar-led videos from a script (Synthesia, HeyGen), editing and repurposing existing footage (Descript, Kapwing, VEED.IO, Opus Clip, Quso.ai, Munch Studio), and dubbing or translating audio (Rask AI, Papercup). You will also find script-to-video tools like InVideo, Lumen5 and Pictory, motion capture with DeepMotion and broadcast graphics with Vizrt AI. Because video is the most compute-heavy AI category, pricing is usually credit-based and free tiers often add watermarks or slower renders. Decide which job you need first, estimate your monthly volume in minutes or clips, and test one real project end to end before subscribing. Our [AI video tools guide](/guides/ai-video-tools-guide) explains each sub-category.`,
    whatToLookFor: [
      { title: 'The job you need done', text: 'Generation, avatars, editing and dubbing are different tools — pick the sub-category that matches your workflow.' },
      { title: 'Credits and render limits', text: 'Check how many minutes or clips each plan includes and what happens when credits run out.' },
      { title: 'Export quality', text: 'Confirm resolution, aspect ratios, caption accuracy and watermark rules on free and paid tiers.' },
      { title: 'Licensing for voices and avatars', text: 'AI voices, avatars and generated footage carry their own usage terms — read them before publishing.' },
      { title: 'Language and caption support', text: 'If your audience is multilingual, look for accurate subtitles and dubbing with native-speaker review options.' },
    ],
    faqs: [
      {
        q: 'Can AI create a full video from a text prompt?',
        a: `AI can generate short clips and turn a script into an avatar-narrated video, but longer structured videos still benefit from planning and human editing. Most creators combine generated shots, stock footage and manual editing.`,
      },
      {
        q: 'Which AI video tool is free?',
        a: `Most tools in this category are listed as freemium, with free tiers that add watermarks or limit credits. Synthesia and Papercup are listed as paid. Check our free AI tools hub for all free and freemium options.`,
      },
    ],
  },
  'audio-generation': {
    intro: `AI audio tools fall into voice and music. On the voice side, ElevenLabs and Murf.ai generate natural-sounding narration and voiceovers for videos, audiobooks and presentations, Resemble AI focuses on voice cloning and enterprise voice synthesis, and OpenAI Whisper is a free, open speech-recognition model for transcription. Suno AI sits in a different lane: generating original songs with vocals and instrumentation from a text prompt. Before choosing a voice tool, check how licensing works for synthetic voices, whether you can clone your own voice with consent controls, and what usage rights your plan grants. For transcription needs, Whisper-based tools are free to self-host, while commercial meeting assistants pair transcription with summaries — see our [meeting productivity guide](/guides/ai-meeting-productivity-tools).`,
    whatToLookFor: [
      { title: 'Voice quality and language coverage', text: 'Listen to samples in your target language and accent — quality varies more than feature lists suggest.' },
      { title: 'Voice cloning consent controls', text: 'If you clone voices, choose tools with clear consent and verification workflows.' },
      { title: 'Commercial licensing', text: 'Check whether generated audio can be used commercially on your plan and whether attribution is required.' },
      { title: 'Duration limits', text: 'Per-character or per-minute caps on narration add up quickly for long-form content.' },
      { title: 'Export formats', text: 'Confirm WAV, MP3 and stem exports if you plan to edit the audio in a video or music workflow.' },
    ],
    faqs: [
      {
        q: 'Is AI music generated by Suno AI free to use?',
        a: `Suno AI is listed as freemium in our directory. Usage rights depend on your plan and Suno’s terms of service — check them before publishing or monetising generated songs.`,
      },
      {
        q: 'What is OpenAI Whisper?',
        a: `Whisper is OpenAI’s open-source automatic speech-recognition model. It transcribes audio in many languages and can be self-hosted for free, which makes it popular as the transcription engine behind other tools.`,
      },
    ],
  },
  'code-assistant': {
    intro: `AI coding assistants help developers write, explain, debug and test code. Some plug into the editors you already use — GitHub Copilot and Tabnine are completion-focused extensions, while Amazon Q Developer (formerly Amazon CodeWhisperer) adds AWS-aware suggestions and security scanning. Others take a larger role: Cursor is an AI-first editor built around chat and multi-file edits, and Replit AI brings an assistant and agent into a browser-based IDE. All of them are useful, and none of them can be trusted without review: suggested code can be subtly wrong, insecure or outdated. Before adopting one on a work codebase, check how the vendor handles code retention, training opt-outs and licence references. Our [AI coding assistants guide](/guides/ai-coding-assistants-guide) walks through the evaluation steps.`,
    whatToLookFor: [
      { title: 'Editor and language support', text: 'Check integration with your IDE, languages and frameworks — the best assistant is the one that fits your workflow.' },
      { title: 'Privacy and data controls', text: 'Confirm code retention policies, training opt-outs and enterprise controls before connecting work repositories.' },
      { title: 'Reference and licence detection', text: 'For commercial work, prefer tools that flag suggestions resembling public licensed code.' },
      { title: 'Agentic vs autocomplete', text: 'Decide whether you want inline suggestions or multi-step edits — they carry different review overhead.' },
      { title: 'Cost per seat', text: 'Compare per-seat pricing with actual daily use; some vendors have usage-based limits on top of the seat fee.' },
    ],
    faqs: [
      {
        q: 'Will AI coding assistants replace developers?',
        a: `No. They speed up boilerplate, tests and explanations, but developers still define problems, review output and own the result. Assistants change how time is spent rather than removing the need for engineering judgement.`,
      },
      {
        q: 'Which AI coding assistant has a free plan?',
        a: `In our directory, Amazon Q Developer is listed as free, while Cursor, Tabnine and Replit AI are freemium and GitHub Copilot is paid. Free-tier terms change frequently, so confirm on each official website.`,
      },
    ],
  },
  'writing-assistant': {
    intro: `AI writing tools do three different jobs. Grammar and style checkers — Grammarly, ProWritingAid, Hemingway Editor and Wordtune — improve text you have already written by flagging errors, unclear sentences and tone issues. Marketing copy generators such as Jasper and Copy.ai produce drafts and variations from briefs and templates. General writing assistants like Chatsonic (and chat tools such as ChatGPT) can outline, draft and rewrite anything given detailed instructions. For most people the highest-value combination is a grammar checker for everything they write, plus a general assistant for first drafts. Marketing teams producing high volumes may prefer a dedicated copy platform with brand-voice controls. See our [AI writing tools guide](/guides/ai-writing-tools-guide) for the full breakdown.`,
    whatToLookFor: [
      { title: 'Editing vs generation', text: 'Decide whether you want help polishing your own text or producing drafts from scratch.' },
      { title: 'Language and tone', text: 'Test in the language and register you actually publish in — quality can differ sharply by language.' },
      { title: 'Advanced suggestions', text: 'Core grammar checks are often free; clarity, tone and plagiarism features usually sit on paid plans.' },
      { title: 'Integrations', text: 'Browser extensions and document-app support matter if you write across many tools.' },
      { title: 'Team and brand controls', text: 'For marketing teams, check brand voice, style guides and shared templates support.' },
    ],
    faqs: [
      {
        q: 'Is Grammarly free to use?',
        a: `Grammarly is listed as freemium: the free tier handles core grammar, spelling and punctuation, while paid plans add advanced style, tone and clarity suggestions. Check the official site for the current plan details.`,
      },
      {
        q: 'Can AI writing tools help with SEO content?',
        a: `They speed up drafting and editing, but search engines reward helpful, original content. Use AI as an assistant alongside real expertise and fact-checking; our marketing workflow guide covers a sensible process.`,
      },
    ],
  },
  'design-tools': {
    intro: `AI design tools help produce visual assets, interfaces and brand materials faster. Established platforms such as Canva AI and Figma AI add generation, copywriting and editing features inside the editors people already use. Adobe Firefly brings generative image and text-effect models into Adobe’s ecosystem, while Designs.ai bundles logo, social and video asset generation. For product design, Uizard turns descriptions and sketches into editable UI mockups, and Galileo AI generates UI layouts from prompts. Generation-first tools are best for exploring options quickly; final work still needs human judgement on brand consistency, hierarchy and accessibility. Visit our [AI design tools guide](/guides/ai-design-tools-guide) for a workflow that keeps craft in the process.`,
    whatToLookFor: [
      { title: 'Your role', text: 'Platform AI (Figma, Canva) suits working designers; generation-first tools help non-designers produce decent assets quickly.' },
      { title: 'Editable output', text: 'Check that generated designs can be exported to editable files you can refine in your real design tool.' },
      { title: 'Brand and asset controls', text: 'Look for brand kits, colour-palette support and consistent style controls if you produce on-brand work.' },
      { title: 'Commercial licensing', text: 'AI asset licences differ by plan — confirm that commercial use is permitted before publishing.' },
      { title: 'Accessibility checks', text: 'AI drafts rarely guarantee contrast and structure; plan for manual accessibility review.' },
    ],
    faqs: [
      {
        q: 'Is Figma AI free?',
        a: `Our directory lists Figma AI as free, but available AI features can vary by plan and workspace. Check Figma’s official website for what is included in your plan.`,
      },
      {
        q: 'Can AI design a logo for my business?',
        a: `Tools like Designs.ai and general image generators can propose logo concepts, but they produce raster images rather than proper vector brand assets. Use them for exploration, then have the final logo refined in vector software.`,
      },
    ],
  },
  chatbots: {
    intro: `Chatbots are conversational assistants built on large language models. The category is concentrated around three major general-purpose assistants — ChatGPT (OpenAI), Claude (Anthropic) and Google Gemini — all of which offer free tiers with usage limits and paid plans with stronger models and higher caps. Beyond the big three, Perplexity AI focuses on answer-with-sources search and Microsoft Copilot integrates chat into Windows and Microsoft 365, while Chatsonic combines chat with writing and research features. The right chatbot depends on your most common tasks: drafting, document analysis, coding help or web research. Test each free tier with your own three prompts, and check data-handling policies before using any assistant for work material. Read our [chatbot buying guide](/guides/how-to-choose-ai-chatbot) and head-to-head comparisons such as [ChatGPT vs Claude](/compare/chatgpt-vs-claude).`,
    whatToLookFor: [
      { title: 'Quality on your tasks', text: 'Run identical prompts on each free tier — drafting, summarising a real document and one accuracy check.' },
      { title: 'Free-tier limits', text: 'Compare daily message caps and which models are available without paying.' },
      { title: 'Search and citations', text: 'If you need current information, prefer assistants that browse the web and cite sources — and verify them.' },
      { title: 'Data controls', text: 'Check training opt-outs and business-plan protections before pasting work documents.' },
      { title: 'Ecosystem and tools', text: 'File upload, image understanding and integrations vary by assistant and plan.' },
    ],
    faqs: [
      {
        q: 'Are AI chatbots free?',
        a: `ChatGPT, Claude and Google Gemini all offer free tiers with limits, while paid plans unlock stronger models and higher usage. For occasional use, free tiers are usually enough.`,
      },
      {
        q: 'Which AI chatbot is best for research?',
        a: `Perplexity AI is designed around answers with cited sources. General chatbots can help shape research questions, and dedicated tools like Elicit or Consensus are better for academic literature. Always verify important facts.`,
      },
    ],
  },
  'research-tools': {
    intro: `AI research tools help find, read and evaluate information — with a strong emphasis on citing real sources. Perplexity AI delivers web answers with links; Elicit and Consensus are built for academic questions grounded in published papers; Scite.ai shows how later papers cite, support or challenge a claim; and Semantic Scholar is a free scholarly search engine with AI relevance and citation analysis. These differ from general chatbots in one crucial way: they tie answers to retrievable sources. That makes them far safer for literature reviews, due diligence and any work where citations matter. Even so, always open the original sources before relying on them. Our [guide for students and researchers](/guides/ai-tools-for-students) explains how to use them responsibly and avoid fabricated references.`,
    whatToLookFor: [
      { title: 'Source grounding', text: 'Prefer tools that link every claim to a retrievable paper or webpage rather than generating unsourced answers.' },
      { title: 'Coverage of your field', text: 'Check that the underlying index covers your discipline, language and publication types.' },
      { title: 'Export and citation formats', text: 'BibTeX, RIS and reference-manager integrations save hours during literature reviews.' },
      { title: 'Full-text access', text: 'Confirm whether the tool reads abstracts or full texts, and how it handles paywalled papers.' },
      { title: 'Verification workflow', text: 'Even grounded tools misread sources — check each key claim against the original.' },
    ],
    faqs: [
      {
        q: 'Can I trust AI research tools for citations?',
        a: `More than a generic chatbot, yes — because tools like Elicit, Consensus, Scite.ai and Semantic Scholar are grounded in academic indexes. But errors still happen, so always open the original paper before citing it.`,
      },
      {
        q: 'Which research tool is free?',
        a: `Semantic Scholar is listed as free in our directory, and Perplexity AI, Elicit, Consensus and Scite.ai are listed as freemium with free tiers. Check each official site for current limits.`,
      },
    ],
  },
  productivity: {
    intro: `AI productivity tools automate the small tasks that fill a working day. Meeting assistants (Otter.ai, Fireflies.ai) record, transcribe and summarise calls. Calendar tools (Motion, Reclaim.ai) schedule tasks and protect focus time. Document and note platforms (Notion AI, Tana, Craft AI, Reflect, Mem AI) add drafting and AI search to your notes. Email clients (Superhuman AI, Shortwave) speed up triage and writing, and translation tools (DeepL, Google Translate AI) handle multilingual work. Most are freemium with paid tiers for teams and heavier usage. The category rewards restraint: pick the one task that costs you the most time, automate it well, then move on. Our [meeting and productivity guide](/guides/ai-meeting-productivity-tools) covers the sub-categories in more detail.`,
    whatToLookFor: [
      { title: 'The time sink it removes', text: 'Choose tools that target a recurring weekly task — meeting notes, scheduling or email triage — not a vague “boost”.' },
      { title: 'Privacy and recording consent', text: 'Meeting recorders and email tools need clear data policies and consent workflows.' },
      { title: 'Platform compatibility', text: 'Check support for your meeting platform, email provider or calendar before subscribing.' },
      { title: 'Integrations', text: 'A tool that syncs with your notes, tasks and calendar saves far more time than a standalone one.' },
      { title: 'Seat pricing', text: 'Per-user plans add up quickly — confirm which features are truly shared at the team level.' },
    ],
    faqs: [
      {
        q: 'What is the best AI meeting note-taker?',
        a: `Otter.ai and Fireflies.ai are the most established options in our directory. Otter.ai is strong for live transcription and shared notes; Fireflies.ai emphasises automatic capture and integrations. Both offer free tiers.`,
      },
      {
        q: 'Are AI calendar tools worth it?',
        a: `If your calendar is heavily booked and you struggle to protect focus time, tools like Reclaim.ai (freemium) and Motion (paid) can help. Otherwise, manual time-blocking may be enough.`,
      },
    ],
  },
  marketing: {
    intro: `AI marketing tools cover the full campaign lifecycle. SEO optimization platforms — Surfer, Clearscope and MarketMuse (now part of Siteimprove) — analyse ranking pages and guide content structure and coverage. Social media suites — Publer, ContentStudio, SocialBee, Predis.ai and RADAAR — combine scheduling with AI writing and creative generation. Jacquard (formerly Phrasee) generates and tests on-brand campaign language for large brands, and Drift (Salesloft) uses AI chat agents for conversational lead qualification. Most teams get the best results by adding AI at specific steps — research, briefs, drafts, social variants — rather than expecting automation to replace strategy. Our [AI marketing workflow guide](/guides/ai-marketing-workflow-guide) maps a practical process from planning to distribution.`,
    whatToLookFor: [
      { title: 'Where it fits in your workflow', text: 'SEO optimization, social scheduling and conversational chat are different jobs — pick the one that removes your bottleneck.' },
      { title: 'Channel coverage', text: 'Check that scheduling tools support the platforms you actually publish on, including approval workflows.' },
      { title: 'Originality and quality controls', text: 'Prefer tools that treat AI as an assistant inside a human editorial process rather than mass publishing.' },
      { title: 'Analytics and reporting', text: 'Confirm the metrics you need to prove what works are included in your plan.' },
      { title: 'Pricing model', text: 'Many marketing platforms are paid-only; free tiers usually cap posts, seats or AI credits.' },
    ],
    faqs: [
      {
        q: 'Can AI tools improve SEO?',
        a: `They help with keyword grouping, content briefs, on-page optimization and editing. Tools like Surfer, Clearscope and MarketMuse guide structure and coverage, but ranking still depends on helpful, original content, technical health and links.`,
      },
      {
        q: 'Which AI social media tools have free plans?',
        a: `In our directory, Publer, ContentStudio, Predis.ai and RADAAR are listed as freemium, while SocialBee is listed as paid. Compare post limits and platform coverage on each official site.`,
      },
    ],
  },
  education: {
    intro: `The education category collects AI platforms for teaching, learning and assessment. Squirrel AI offers adaptive tutoring that adjusts content to each learner, Cognii provides conversational assessment that evaluates written answers, Coursebox helps educators build courses and quizzes with AI, and Gradescope streamlines grading and assessment workflows for instructors. These are complements to human teaching — adaptive systems and automated grading raise important questions about data, fairness and oversight, so institutions typically evaluate them carefully before adoption. Students looking for AI study and research help should also see our [research tools](/category/research-tools) and the guide on [AI tools for students and researchers](/guides/ai-tools-for-students), including the academic integrity rules of thumb.`,
    whatToLookFor: [
      { title: 'Pedagogy fit', text: 'Match the tool to the learning goal: tutoring, assessment, course building or grading workflows.' },
      { title: 'Learner data protection', text: 'Education data is sensitive — check privacy policies, retention and compliance with local student-data rules.' },
      { title: 'Fairness and oversight', text: 'Automated grading and adaptive paths need human review processes; ask vendors how bias is monitored.' },
      { title: 'Institutional integration', text: 'LMS compatibility and single sign-on often decide whether a tool gets adopted at all.' },
      { title: 'Pricing and pilots', text: 'Most education platforms are paid or freemium; start with a small pilot before institution-wide licences.' },
    ],
    faqs: [
      {
        q: 'What is adaptive learning with AI?',
        a: `Adaptive learning systems such as Squirrel AI adjust the difficulty and sequence of content based on each learner’s performance. They aim to personalise practice, while teachers and institutions keep oversight of progress.`,
      },
      {
        q: 'Are AI education tools free for students?',
        a: `Most education platforms in our directory are listed as freemium or paid and are typically purchased or piloted by institutions. Students can explore free research and study tools such as Semantic Scholar, see our research tools category.`,
      },
    ],
  },
  'data-analysis': {
    intro: `AI data tools span a wide range. Natural-language analytics tools — Julius AI, Akkio, Obviously AI — let non-technical users ask questions of spreadsheets, build forecasts and generate charts. Text and vision tools help structure unstructured data: MonkeyLearn and ParallelDots for text analysis, Labelbox, Roboflow, Scale AI and Snorkel AI for labelling and computer-vision datasets. ML platforms such as Weights & Biases, Comet, Neptune.ai, ClearML, MLflow, Kubeflow, Amazon SageMaker and BigQuery ML help teams track, train and deploy models. There are also enterprise platforms (DataRobot, H2O.ai), a feature platform (Tecton) and data sources (People Data Labs). Our [AI data analysis tools guide](/guides/ai-data-analysis-tools-guide) explains which group matches your job — start with the decision you want to make, not the model.`,
    whatToLookFor: [
      { title: 'Which job you actually have', text: 'Spreadsheet Q&A, data labelling and MLOps are different tool families — pick by job before comparing products.' },
      { title: 'Data residency and security', text: 'Confirm where data is stored and processed, especially for customer or personal datasets.' },
      { title: 'Verification and transparency', text: 'AI-generated analyses need checking; prefer tools that show their reasoning, queries or sources.' },
      { title: 'Integration with your stack', text: 'For ML work, check compatibility with your cloud, storage, version control and monitoring tools.' },
      { title: 'Open-source alternatives', text: 'MLflow and Kubeflow are free and open source — consider them before paying for enterprise platforms.' },
    ],
    faqs: [
      {
        q: 'What is the easiest AI tool for analysing a spreadsheet?',
        a: `Julius AI is designed for uploading data and asking questions in plain language, with charts and summaries in return. Always verify the outputs against your source data before acting on them.`,
      },
      {
        q: 'Which ML tools in this category are free?',
        a: `MLflow and Kubeflow are open source and listed as free in our directory. Many commercial platforms, including Weights & Biases, Comet, Neptune.ai and Roboflow, offer freemium tiers.`,
      },
    ],
  },
  automation: {
    intro: `Automation platforms connect your apps and run workflows without manual effort. Mature tools — Zapier AI, Make, n8n and Bardeen — trigger actions across hundreds of services and now include AI steps that can classify messages, summarise documents, draft replies or extract data. Among them, Zapier focuses on ease of use, Make on visual multi-step flows, n8n on self-hosted flexibility for technical teams and Bardeen on browser-based automations. At the experimental end, AutoGPT, AgentGPT, LoopGPT and BabyAGI explore autonomous agents that break goals into tasks and run them in loops — valuable for learning and prototypes, but not yet dependable for unsupervised business processes. Our [workflow automation guide](/guides/ai-workflow-automation-guide) includes five starter automations and safety rules.`,
    whatToLookFor: [
      { title: 'App coverage', text: 'Make sure the tools you use daily are supported with reliable triggers and actions.' },
      { title: 'Human-in-the-loop steps', text: 'Prefer workflows where AI drafts or classifies and a person approves anything outgoing.' },
      { title: 'Reliability and logging', text: 'Check error handling, retries and run history — automation failures must be visible.' },
      { title: 'Self-hosting and data locality', text: 'If data cannot leave your infrastructure, evaluate self-hostable platforms such as n8n.' },
      { title: 'Task and seat pricing', text: 'Usage-based pricing grows with volume — estimate monthly tasks before committing to a plan.' },
    ],
    faqs: [
      {
        q: 'Are autonomous AI agents reliable enough for business use?',
        a: `Not for unsupervised work. AutoGPT, AgentGPT, LoopGPT and BabyAGI are interesting experiments, but they can go off track and incur API costs. Keep human approval in any workflow that affects customers, money or records.`,
      },
      {
        q: 'What is the difference between Zapier and Make?',
        a: `Both are visual automation platforms. Zapier emphasises simplicity and a very large integrations catalogue; Make offers a canvas for more complex multi-step logic. See our comparison page for a side-by-side breakdown.`,
      },
    ],
  },
  other: {
    intro: `This category collects AI tools that do not fit neatly into the other thirteen categories, but still solve clear problems. Close is an AI-assisted CRM for sales teams, and Superseek is listed as a paid research and intelligence tool. Smaller categories like this tend to change quickly: tools are added, repositioned or retired as the market matures. If you are looking for something specific and cannot find it here, browse our [all categories](/categories) index or the full [free AI tools](/free-ai-tools) list, and use the search bar at the top of the page.`,
    whatToLookFor: [
      { title: 'A clear job', text: 'Tools outside the main categories should still map to a specific recurring task you can describe.' },
      { title: 'Overlap with bigger categories', text: 'Check whether a CRM, chatbot or automation tool in another category already covers the same need.' },
      { title: 'Trial before commitment', text: 'Niche tools change fast — start with whatever trial or demo is offered.' },
    ],
    faqs: [
      {
        q: 'Why are some tools listed under “Other”?',
        a: `We use “Other” for tools that do not clearly belong to one of the thirteen main categories. As the directory grows, tools may move into new or more specific categories.`,
      },
    ],
  },
};
