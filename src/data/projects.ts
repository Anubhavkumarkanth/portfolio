import type { Project, Track } from './types'

// Data projects, most relevant first. Every number comes from the project's
// own README or resume line, so it can be checked against the repository.
// The software view retells two of them from the engineering side, further down.
// Each view lists the projects on its matching resume.

const dataProjects: Project[] = [
  {
    slug: 'upi-pulse',
    name: 'UPI Pulse',
    hook: 'Your UPI payment failed. Was it you, or the bank?',
    summary:
      'I turned 57 months of NPCI’s bank-by-bank reports into one clean table and a live site that answers that question for India’s 50 busiest banks. Bank-side failures fell from 1.45% of payments in 2022 to 0.26% in 2026, while customer-side ones, like a wrong PIN, doubled.',
    results: [
      { value: '1.45% → 0.26%', label: 'bank-side failures, 2022 to 2026' },
      { value: '45 of 50', label: 'banks under RBI’s reported 1% line' },
      { value: '50', label: 'data checks; one caught an error in NPCI’s own file' },
    ],
    choices: [
      {
        pick: 'DuckDB',
        over: 'PostgreSQL',
        because:
          'it runs SQL straight on a file inside the Python script. No database server to set up, so the whole pipeline rebuilds for free on every update.',
      },
      {
        pick: 'Automated data checks (pytest)',
        over: 'spot-checking in Excel',
        because:
          'they run by themselves before every update, so a bad file never reaches the site. That is how a missing decimal point in NPCI’s August 2022 figures got caught.',
      },
      {
        pick: 'A static site',
        over: 'a Power BI dashboard',
        because: 'anyone can open it on a phone with no account or licence, and every chart has a plain table view.',
      },
    ],
    tools: ['SQL', 'Python', 'pandas', 'DuckDB', 'pytest', 'GitHub Actions'],
    shots: [
      {
        src: 'projects/upi-pulse-trend.webp',
        alt: 'Line chart of UPI technical declines across the top 50 banks from 2022 to 2026, falling from above 1% to about 0.26%, with a dashed 1% line',
        caption: 'Bank-side failures, weighted by each bank’s payments. The dashed line is the 1% target.',
        width: 1600,
        height: 842,
      },
      {
        src: 'projects/upi-pulse-scoreboard.webp',
        alt: 'Bank scoreboard table listing State Bank of India, Bank of Baroda, HDFC Bank and others with technical and business decline rates and 12-month sparklines',
        caption: 'The scoreboard: every top-50 bank, its rates this month and a 12-month mini-chart.',
        width: 1600,
        height: 991,
      },
    ],
    links: {
      github: 'https://github.com/Anubhavkumarkanth/upi-pulse',
      demo: 'https://anubhavkumarkanth.github.io/upi-pulse/',
    },
    question:
      'A failed UPI payment is one of two kinds. A technical decline means the bank’s or the network’s systems failed. A business decline is a normal “no”, like a wrong PIN or a low balance. One combined failure rate hides which is which. RBI has reportedly asked banks to keep technical declines under 1%: who actually meets that line, and is it getting better?',
    steps: [
      'Saved NPCI’s monthly “Top 50 Member Performance” tables (Jan 2022 to Sep 2026) unchanged, so every number traces back to its source.',
      'Gave each bank one name. NPCI’s files use 78 different names for 62 banks.',
      'Wrote 50 automatic checks: percentages stay between 0 and 100, the three outcomes add up to 100%, and every month has exactly 50 banks.',
      'Weighted every rate by each bank’s number of payments, so the figures show what a typical payer actually experiences.',
      'Flagged unusual months with a robust z-score: a measure of how far a month sits from that bank’s normal, built so one-off spikes don’t distort it.',
      'Added a question box: an AI model turns a plain-English question into SQL, and code checks the query is read-only before it runs. It got 30 of 30 test questions right.',
    ],
    findings: [
      'Technical declines fell every year: about 1.45% of payments in 2022, then 1.01%, 0.59%, 0.40% and 0.26% so far in 2026. That is about 1 payment in 385.',
      '45 of the top 50 banks were under the 1% line in September 2026, up from 24 in January 2022.',
      'Business declines doubled, from 5.2% in 2023 to 10.1% in 2026. SBI alone explains 0.70 points of the 3.39-point rise.',
      'NPCI published its August 2022 reversal rates without the decimal point (“9123.00%” for 91.23%). The checks caught it; the raw file stays unchanged and the fix is documented.',
    ],
    limits: [
      'The data is monthly totals per bank, so it shows that payments failed, not why.',
      'The 1% line comes from press reports of RBI’s request. It is not a published rule.',
      'The AI can misread a question, which is why the SQL it wrote is always shown next to the answer.',
    ],
  },
  {
    slug: 'retail-cancellation-leakage',
    name: 'Retail Cancellation Leakage',
    hook: 'Half of this shop’s “lost” sales were never really lost.',
    summary:
      'I analysed 1.07 million real sales rows from a UK online gift shop. The headline said 3.65% of sales were cancelled, but half of that was orders undone within 24 hours, so the cancellations the shop can actually act on come to 1.88%.',
    results: [
      { value: '3.65% → 1.88%', label: 'real cancellation rate, once quick reversals are set apart' },
      { value: '49.5%', label: 'of cancelled value was undone within 24 hours' },
      { value: '2 orders', label: 'explained the two worst months' },
    ],
    choices: [
      {
        pick: 'MySQL 8',
        over: 'SQLite',
        because:
          'it runs as a real database server, like the ones analysts query at work, and one Docker command sets it up, so anyone can still rerun the analysis.',
      },
      {
        pick: 'A customer-level bootstrap',
        over: 'the textbook confidence-interval formula',
        because:
          'it re-runs the numbers 2,000 times on reshuffled samples of whole customers. One customer’s orders aren’t independent of each other, and the textbook formula assumes they are.',
      },
      {
        pick: 'Power BI plus a web dashboard',
        over: 'Power BI alone',
        because:
          'Power BI is what most teams already use, so the report is there, built on a star schema (one sales table linked to product, customer and date tables). The web version opens in any browser.',
      },
    ],
    tools: ['SQL', 'MySQL', 'Python', 'pandas', 'Power BI', 'DAX', 'Excel', 'Plotly'],
    shots: [
      {
        src: 'projects/retail-dashboard.webp',
        alt: 'Dashboard with four headline figures and four charts: monthly cancellation rate with and without reversals, where cancelled value comes from, top 10 products and rate by country with confidence ranges',
        caption: 'The live dashboard. The grey line is the headline rate; the blue line is the rate without quick reversals.',
        width: 1180,
        height: 1094,
      },
      {
        src: 'projects/retail-powerbi.webp',
        alt: 'Power BI overview cards: £19,699,785 gross sales, £719,656 cancelled, 3.65% headline rate, 49.5% reversal share and 1.88% adjusted rate',
        caption: 'The Power BI report’s overview. With no filters it matches the Python pipeline to the pound.',
        width: 1600,
        height: 278,
      },
    ],
    links: {
      github: 'https://github.com/Anubhavkumarkanth/retail-cancellation-leakage',
      demo: 'https://anubhavkumarkanth.github.io/retail-cancellation-leakage/',
    },
    question:
      'How much money does this shop lose to cancelled orders, where does it come from, and how much of it can the business actually do something about?',
    steps: [
      'Checked the original file against a fixed fingerprint (SHA-256), so every run starts from exactly the same data.',
      'Cleaned it in SQL with written rules: 22,523 duplicates, 6,029 zero-price rows and 5,901 non-product rows like postage, each removed for a stated reason.',
      'Defined a quick reversal: the same customer cancels the same product and quantity within 24 hours. Tests check the edges: 23 h 59 min counts, 24 h 1 min doesn’t.',
      'Broke the results down by month, product, country and customer using CTEs (named steps inside one query) and window functions (rankings and running totals).',
      'Published a dashboard, an Excel summary and a four-page Power BI report, behind 22 automated tests.',
    ],
    findings: [
      '49.5% of cancelled value was quick reversals. Set apart, the cancellation rate falls from 3.65% to 1.88%.',
      'Two single orders of 80,995 and 74,215 units, each cancelled within 16 minutes, caused the two biggest monthly spikes and 34% of all cancelled value.',
      'The top 5% of products hold 53% of the remaining cancelled value, so a short list is the place to start.',
      'Spain’s alarming 12% rate comes from one customer. Without them it is 0.8%, so no country-wide action is needed.',
    ],
    limits: [
      'The data has no cancellation reasons and no link to the original order, so the 24-hour rule is a careful rule of thumb.',
      '22% of sale lines have no customer ID, so customer-level figures cover identified customers only.',
      'Cancelled value is the invoice price, not lost profit.',
    ],
  },
  {
    slug: 'sip-friction-analyzer',
    name: 'SIP Friction Analyzer',
    hook: 'Pause your SIP for a year and you skip ₹1.2 lakh. By year 20 it has cost you ₹9.75 lakh.',
    summary:
      'A SIP is a fixed amount invested every month, and most SIP calculators assume you never miss one. This app lets you add real life (a skipped month, a pause, a cut) and shows what it costs at the end, as a range of likely outcomes rather than one hopeful number.',
    results: [
      { value: '₹9.75L', label: 'cost of a one-year pause on ₹10,000 a month at 12%' },
      { value: '1,000', label: 'random market paths behind every range' },
      { value: '0.80 → 0.06 ms', label: 'one user’s history lookup after adding an index' },
    ],
    choices: [
      {
        pick: 'Monte Carlo simulation',
        over: 'one fixed yearly return',
        because:
          'markets don’t return 12% every year. Running 1,000 random paths gives a likely range (worst 10%, middle, best 10%) instead of one optimistic line.',
      },
      {
        pick: 'FastAPI',
        over: 'Flask',
        because: 'it checks every request against a typed schema by itself, so bad input is rejected before it reaches the maths.',
      },
      {
        pick: 'PostgreSQL',
        over: 'SQLite',
        because:
          'many users can save runs at the same time, and its query plans (EXPLAIN ANALYZE) showed exactly where an index would speed things up.',
      },
    ],
    tools: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'TypeScript', 'pytest'],
    shots: [
      {
        src: 'projects/sip-dashboard.webp',
        alt: 'SIP Friction results for ₹10,000 a month over 20 years with a pause from month 12 to 24: ideal wealth ₹99.91L, actual ₹87.95L, compounding loss ₹11.96L, total invested ₹22.70L, discipline score 90.65, compliance 94.6%, and a chart of ideal and actual growth',
        caption: 'A 20-year plan with a 13-month pause: ₹11.96 lakh lost to compounding, and a discipline score of 90.65 out of 100.',
        width: 1184,
        height: 1594,
      },
    ],
    links: {
      github: 'https://github.com/Anubhavkumarkanth/sip-friction-analyzer',
      demo: 'https://sip-friction-analyzer.onrender.com',
    },
    question: 'How much does real-life inconsistency, not the market, cost someone who invests every month?',
    steps: [
      'Built the simulation in Python: an ideal plan and an actual plan with your skips, pauses and cuts, both compounded month by month.',
      'Added three plain measures: compounding loss (money lost to the gaps), compliance rate (share of the planned money actually invested) and a 0–100 discipline score.',
      'Saved every run and the events behind it to PostgreSQL in one transaction (all of it saves, or none of it), so any result can be explained later.',
      'Checked the maths by hand: skipping month 2 of a ₹5,000 plan at 12% leaves ₹5,578 less after a year, matching the app.',
    ],
    findings: [
      'A one-year pause in year 3 costs about eight times the money skipped, because those months miss 17 more years of compounding.',
      'Halving the amount for a year hurts less than pausing, but the gap still grows all the way to the end.',
      'An index on (user, date) made one user’s history lookup about 13 times faster: 0.80 ms to 0.06 ms on 20,000 test rows. The whole endpoint gains less, 3.84 ms to 2.83 ms.',
    ],
    limits: [
      'Returns are modelled as normally distributed with steady volatility, so rare crashes are under-represented.',
      'Ignores tax, fund fees and inflation. A learning tool, not financial advice.',
    ],
    extra: 'sip-playground',
  },
]

const bySlug = (slug: string) => dataProjects.find((p) => p.slug === slug)!

// Software view: the same repositories, told from the engineering side. Screenshots,
// links and anything not overridden come from the data version above.

const sipSoftware: Project = {
  ...bySlug('sip-friction-analyzer'),
  hook: 'This app had its maths written twice, in two languages. I cut it to one.',
  summary:
    'A SIP is a fixed amount invested every month, and this app shows what skipping or pausing payments costs by the end of the plan. I built the backend in Python: it checks each request, runs the calculation once, on the server, and saves the run with its events in one database transaction (all of it saves, or none of it).',
  results: [
    { value: '58', label: 'backend tests, 37 of them against a real PostgreSQL database' },
    { value: '0.80 → 0.06 ms', label: 'one user’s history lookup after adding an index' },
    { value: '1 transaction', label: 'per run: the result and its events save together or not at all' },
  ],
  choices: [
    {
      pick: 'FastAPI',
      over: 'Flask',
      because: 'it checks every request against a typed schema by itself, so bad input is rejected before it reaches the maths.',
    },
    {
      pick: 'PostgreSQL',
      over: 'SQLite',
      because:
        'many users can save runs at the same time, and its query plans (EXPLAIN ANALYZE) showed exactly where an index would speed things up.',
    },
    {
      pick: 'One calculation on the server',
      over: 'a second copy in the browser',
      because:
        'the browser used to redo the maths in TypeScript, and nothing kept the two copies in step. Now one backend decides every result.',
    },
  ],
  question:
    'A money calculator is only useful if its answers are right, the same everywhere, and still explainable a month later. How do you build the backend so that holds?',
  steps: [
    'Wrote the calculation engine in Python: an ideal plan and an actual plan with your skips, pauses and cuts, compounded month by month, plus a Monte Carlo mode that plays out 1,000 random market paths.',
    'Built the API with FastAPI. Pydantic, its validation library, checks every request, so a pause that ends before it starts gets a clear 422 error (a “fix your input” reply) instead of crashing the server.',
    'Designed three tables (users, runs, events) with foreign keys, cascading deletes and CHECK constraints: rules the database itself enforces, so a score of 150 can never be saved.',
    'Saved each run and the events behind it in one transaction, so a run is never stored without its events.',
    'Added sign-in with JWT (a signed token the browser sends with each request), so each user sees only their own runs.',
    'Removed the second copy of the calculation from the React front end.',
    'Set up CI on GitHub Actions (automatic checks on every change): lint, type checks, the tests against PostgreSQL and a build.',
  ],
  findingsTitle: 'How it turned out',
  findings: [
    '58 backend tests pass: 21 check the engine against the textbook annuity formula, and 37 run the API against a real PostgreSQL database.',
    'The tests cover the awkward cases: expired and forged sign-in tokens, one user trying to read another’s runs, the one-transaction save and the cascading delete.',
    'An index on (user, date) made one user’s history lookup about 13 times faster, 0.80 ms to 0.06 ms on 20,000 rows. The whole endpoint gains less (3.84 ms to 2.83 ms), and the write-up says so.',
    'Checked the maths by hand: skipping month 2 of a ₹5,000 plan at 12% leaves ₹5,578 less after a year, matching the app.',
  ],
  limits: [
    'There is one seeded account and no sign-up, so the “only your own runs” rule is enforced and tested, but the live demo can’t show it with a second user.',
    'Nothing limits sign-in attempts yet, and the Monte Carlo endpoint is public: capped per request, not per visitor.',
    'Ignores tax, fund fees and inflation. A learning tool, not financial advice.',
  ],
}

const upiSoftware: Project = {
  ...bySlug('upi-pulse'),
  hook: 'Anyone can ask this site a question. An AI writes the SQL, and my code decides whether it runs.',
  summary:
    'UPI Pulse tracks how often UPI payments fail at India’s 50 busiest banks. Behind the site is a Python pipeline that rebuilds everything from NPCI’s raw files, and a small FastAPI service that turns a plain-English question into a database query, checks it, runs it and shows the answer with the query beside it.',
  results: [
    { value: '30 of 30', label: 'test questions answered right' },
    { value: '50', label: 'automatic data checks before every update' },
    { value: '78 → 62', label: 'bank names in NPCI’s files, merged to one per bank' },
  ],
  choices: [
    {
      pick: 'DuckDB',
      over: 'PostgreSQL',
      because:
        'it runs SQL straight on a file inside the Python script. No database server to set up, so the whole pipeline rebuilds for free on every update.',
    },
    {
      pick: 'Checking the AI’s query in code',
      over: 'trusting the prompt',
      because:
        'a prompt can be talked round, and code can’t. The query must be one read-only SELECT on one table, returns at most 200 rows and is stopped after 5 seconds.',
    },
    {
      pick: 'Stand-in models in the tests',
      over: 'calling the real AI on every push',
      because:
        'the tests stay free and repeatable, and a stand-in can be told to obey an attacker, which shows exactly what would reach the page.',
    },
  ],
  tools: ['Python', 'FastAPI', 'DuckDB', 'SQL', 'pandas', 'pytest', 'Gemini API', 'GitHub Actions'],
  question:
    'How do you let anyone on the internet question a database through an AI model, without the model inventing numbers or an attacker steering it?',
  steps: [
    'Wrote the parser that reads NPCI’s saved monthly files and gives each bank one name. NPCI uses 78 names for 62 banks.',
    'Put 50 data checks in front of the build, so a bad or changed NPCI file stops the update instead of reaching the site.',
    'Built the question service in FastAPI. The model writes only the query; every number and name in the answer comes from running it.',
    'Locked the database down: it lives in memory, holds only the rows the site shows, and cannot read files or reach the network.',
    'Limited each visitor to 8 questions a minute and 50 a day, so the free service can’t be drained.',
    'Set the deploy so Render publishes a change only after the tests pass on GitHub.',
  ],
  findingsTitle: 'How it turned out',
  findings: [
    '30 of 30 test questions answered right, and each question’s query is published.',
    'Put 16 questions it should refuse to the live model: it refused 14. It turned down all 8 attacks, and the 2 it shouldn’t have answered are recorded as failures, not hidden.',
    'The data checks caught a real error in NPCI’s own figures: August 2022 rates published without the decimal point.',
    'The monthly AI summary is published only if every number in it matches the data.',
  ],
  limits: [
    'A query can still work out a misleading number from real columns, which is why the query is always shown next to the answer.',
    'The visitor limits are counted in memory, so they reset when the free service restarts.',
    '16 red-team questions are a small sample, written by the same person who wrote the checks.',
  ],
}

// Software only: it is on the Software Engineer resume, not the Data Analyst one.
const hybridIntentRouter: Project = {
  slug: 'hybrid-intent-router',
  name: 'Hybrid Intent Router',
  hook: 'Same overall accuracy as sending everything to an LLM, with 88.9% fewer LLM calls.',
  summary:
    'A voice bot first has to work out what the customer wants, and paying a large language model (LLM) to read every message is slow and costly. I fine-tuned a small model that answers when it is sure and sends only the unsure messages to Google’s Gemini, in English, Hindi and Kannada.',
  results: [
    { value: '84.2% vs 84.1%', label: 'accuracy across three languages, against sending everything to the LLM' },
    { value: '88.9%', label: 'fewer LLM calls, so 88.9% lower LLM cost' },
    { value: '41.2 req/s', label: 'under load through NGINX, with 0 failures out of 4,908' },
  ],
  choices: [
    {
      pick: 'MuRIL',
      over: 'XLM-R (the more popular multilingual model)',
      because:
        'it was pre-trained on 17 Indian languages and does Hindi and Kannada better when trained on English only, going by published results on the same dataset.',
    },
    {
      pick: 'My own PyTorch training loop',
      over: 'the Hugging Face Trainer',
      because: 'every step (forward pass, loss, backward pass, update) is in plain view, so it is easier to explain and debug.',
    },
    {
      pick: 'Temperature scaling',
      over: 'the model’s raw confidence scores',
      because:
        'a fine-tuned model is over-confident. One fitted number makes “90% sure” mean right about 90% of the time, and only then does a confidence cut-off make sense.',
    },
  ],
  tools: ['Python', 'PyTorch', 'Hugging Face Transformers', 'Gemini API', 'Flask', 'gunicorn', 'NGINX', 'ONNX Runtime', 'PostgreSQL', 'pytest'],
  shots: [
    {
      src: 'projects/hybrid-intent-router.webp',
      alt: 'Hybrid Intent Router live page: “A voice assistant brain that understands India’s languages and only pays for an LLM when it has to”, with cards for 84.2% accuracy, 89% of messages answered without the LLM, 89% lower LLM cost and 7 times faster per message',
      caption: 'The live demo. You can speak or type in English, Hindi, Kannada or Hinglish and hear the reply.',
      width: 1600,
      height: 920,
    },
  ],
  links: {
    github: 'https://github.com/Anubhavkumarkanth/hybrid-intent-router',
    demo: 'https://hybrid-intent-router.onrender.com',
  },
  question:
    'Before a voice bot can set an alarm or check the weather, it has to work out the customer’s intent. An LLM does that well but is billed per message and takes over a second. Can a small, free model take most of the messages, including in Indian languages it was never trained on, without losing accuracy?',
  steps: [
    'Used Amazon’s MASSIVE dataset: 60 intents, with the same sentences in English, Hindi and Kannada.',
    'Fine-tuned MuRIL with my own PyTorch loop on English data only, then tested it on Hindi and Kannada it had never seen (called zero-shot transfer).',
    'Ran the LLM baseline with Gemini, forcing its reply into one of the 60 labels, and cached every answer so the analysis re-runs without an API key.',
    'Calibrated the small model’s confidence with temperature scaling, then picked the cut-off on separate dev data with a rule written down before seeing any test results.',
    'Served it with Flask inside gunicorn behind NGINX on Linux, and load-tested it with 20 simulated users.',
    'Shrank the model from 950 MB to 168 MB (kept only the English, Hindi and Kannada vocabulary and stored the weights in 8 bits), so it fits on Render’s free 512 MB server.',
  ],
  findingsTitle: 'How it turned out',
  findings: [
    'Across the three languages the router scored 84.2%, against 84.1% for the LLM alone, while sending only 11.1% of messages to the LLM. That is the average: it wins in English (90.6% against 86.2%) and loses about 2 points in Hindi (82.0% against 84.2%) and Kannada (80.0% against 81.8%).',
    'LLM cost per 1,000 messages fell from $0.30 to $0.03, and typical time per message from 1,344 ms to 186 ms.',
    'Trained on English only, the small model still scored 77.9% on Hindi and 70.7% on Kannada.',
    'The smaller deployed model gives the same answer as the original on 98 to 100% of test sentences.',
  ],
  limits: [
    'MASSIVE is voice-assistant data (alarms, music, weather), not banking or customer support.',
    'The Hindi and Kannada sentences are professional translations, not real mixed-language speech.',
    'The load test ran with the LLM switched off. With it on, an unsure message holds a worker for the whole LLM call, so throughput would be lower.',
  ],
}

export const projectsByTrack: Record<Track, Project[]> = {
  software: [hybridIntentRouter, sipSoftware, upiSoftware],
  data: dataProjects,
}
