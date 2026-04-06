const DOCS = [
  {
    id:'fund-thesis', title:'Fund Overview & Investment Thesis', icon:'◈', chunks:[
      {id:'ft1',text:`Inovexus is a community-based, cross-border acceleration fund focused on early-stage European tech companies with global ambitions. The fund operates as a deal club — investors review and commit to each deal individually through SPVs, rather than committing capital to a blind pool upfront. This structure gives LPs full visibility and autonomy over each investment decision.`},
      {id:'ft2',text:`Investment thesis: Inovexus targets pre-seed to pre-Series A European startups expanding globally, primarily into US markets. Core sectors include B2B SaaS, fintech, marketplace models, and deeptech. The fund prioritises companies with strong founding teams, early revenue signals, and a credible path to US or Asian market entry within 18 months of investment.`},
      {id:'ft3',text:`Fund scale: Inovexus manages a community of 2,000+ investors (LPs), 300+ mentors, and 70+ portfolio companies. The fund reviews approximately 100 startup applications per month and invests in 2–3 companies per month. The portfolio survival rate is 90%, one of the strongest in European early-stage venture.`},
      {id:'ft4',text:`Geographic focus: Primary markets are France, Germany, UK, Netherlands, and the Nordics. Inovexus has operating presence in Paris, London, and Berlin, with investor networks spanning Asia and the United States. Cross-border deals — European founding teams with US expansion plans — represent 60% of the current portfolio.`}
    ]
  },
  {
    id:'spv-faq', title:'SPV & Deal Club FAQ', icon:'⬡', chunks:[
      {id:'sf1',text:`What is an SPV? A Special Purpose Vehicle (SPV) is a dedicated legal entity created for a single investment. When Inovexus approves a startup, LPs who wish to participate pool their capital into an SPV, which then makes one consolidated investment into the startup. The startup sees a single clean cap table entry. LPs receive proportional equity in the startup through their SPV stake.`},
      {id:'sf2',text:`How does the deal club work? Inovexus presents curated deals to its LP community at a pace of 2–3 per month. Each LP reviews the deal memo and decides independently whether to participate. There is no obligation to invest in every deal. Minimum ticket sizes typically range from €10,000 to €25,000 depending on the deal. LPs can build a diversified portfolio by participating in multiple deals over time.`},
      {id:'sf3',text:`What is the investment process timeline? From IC approval to SPV close typically takes 3–4 weeks. Week 1: deal memo distributed, LP outreach begins. Week 2: soft commitments collected. Week 3: KYC/AML verification for participating LPs. Week 4: firm commitments, wire transfers, SPV formally closed. Inovexus uses Roundtable for SPV administration and capital collection.`},
      {id:'sf4',text:`What fees apply? Inovexus charges a 2% management fee on committed capital and 20% carried interest on profits, calculated per SPV after returning the original investment to LPs. There are no setup fees for participating in individual deals. KYC/AML verification is a one-time process per LP and does not need to be repeated for subsequent deals.`},
      {id:'sf5',text:`How are returns distributed? When a portfolio company is acquired or completes an IPO, Inovexus liquidates the SPV position and distributes proceeds to participating LPs proportionally. Distributions typically occur within 30 days of a liquidity event. Inovexus provides detailed exit reporting to all LPs involved in the relevant SPV.`}
    ]
  },
  {
    id:'portfolio-databridge', title:'Portfolio Brief: DataBridge', icon:'▣', chunks:[
      {id:'db1',text:`DataBridge is a B2B SaaS company providing AI-powered data integration infrastructure for mid-market European enterprises. Founded in 2022 by former engineers from SAP and Palantir, the company enables non-technical teams to build data pipelines across 200+ enterprise tools without writing code. Headquarters: Paris, France. US office opened Q4 2024 in New York.`},
      {id:'db2',text:`DataBridge investment details: Inovexus invested at pre-Series A, leading a €3.2M round via SPV in Q2 2024. Current valuation (post-money): €18M. Inovexus ownership: 8.5% on a fully diluted basis. 34 LPs participated in the SPV with an average ticket of €28,000. The round also included participation from two angels with enterprise SaaS backgrounds.`},
      {id:'db3',text:`DataBridge Q1 2025 metrics: ARR €1.4M (up 180% YoY), MRR growth 14% month-over-month, net revenue retention 118%, 47 enterprise customers. US market: 6 paying customers, €180K ARR within 6 months of launch. Team: 28 employees (up from 11 at time of investment). Next milestone: Series A targeting €8–10M, expected Q3 2025.`},
      {id:'db4',text:`DataBridge risks and watch items: customer concentration — top 3 customers represent 38% of ARR. Sales cycle length averaging 4.2 months, which limits growth speed in the US market where they are less established. Competition from Fivetran and Airbyte intensifying in the mid-market segment. Management is addressing this by building a channel partnership programme with major SIs.`}
    ]
  },
  {
    id:'portfolio-greenflow', title:'Portfolio Brief: GreenFlow', icon:'▣', chunks:[
      {id:'gf1',text:`GreenFlow is a climate technology company building carbon accounting and reporting software for European SMEs. Founded in Amsterdam in 2023 by a team with backgrounds in sustainability consulting and enterprise software. The product helps companies measure, report, and reduce Scope 1, 2, and 3 emissions in compliance with CSRD (EU Corporate Sustainability Reporting Directive) requirements.`},
      {id:'gf2',text:`GreenFlow investment details: Inovexus invested at pre-seed via SPV in Q3 2023. Investment amount: €450K as part of a €1.1M round. Current post-money valuation: €6M (up from €2.5M at investment). 22 LPs participated. The company has since raised a €2M bridge round from climate-focused angels.`},
      {id:'gf3',text:`GreenFlow Q1 2025 metrics: 210 paying SME customers, ARR €380K, MRR growing at 22% month-over-month. CSRD enforcement creating significant tailwind — regulatory deadline driving enterprise adoption. Expanding into Germany and France from Dutch base. Team of 14. Seeking Series A of €4M in H2 2025 to fund expansion.`}
    ]
  },
  {
    id:'portfolio-medsync', title:'Portfolio Brief: MedSync', icon:'▣', chunks:[
      {id:'ms1',text:`MedSync is a healthtech company that automates clinical workflow coordination across hospital departments. Founded in Berlin in 2022, MedSync's platform reduces administrative burden on clinical staff by automating patient handoffs, scheduling, and documentation across the care pathway. Key customers include mid-sized German and Austrian hospitals.`},
      {id:'ms2',text:`MedSync investment details: Inovexus invested at pre-Series A via SPV in Q1 2024. Investment: €2.1M as part of a €5M round co-led with a Berlin-based health-focused VC. Inovexus SPV ownership: 4.2%. 28 LPs participated with an average ticket of €35,000. Current post-money valuation: €28M.`},
      {id:'ms3',text:`MedSync Q1 2025 metrics: 18 hospital contracts (up from 4 at investment), ARR €2.8M, NPS score 67 (exceptional for healthcare enterprise). Regulatory pathway to UK and Netherlands markets underway. Series A extension of €3M closed in February 2025 to fund UK expansion. Team of 41.`}
    ]
  },
  {
    id:'q1-update', title:'Q1 2025 Portfolio Update', icon:'◎', chunks:[
      {id:'qu1',text:`Q1 2025 portfolio highlights: The Inovexus portfolio delivered strong performance in Q1. Aggregate portfolio ARR grew 47% year-over-year. Three portfolio companies — DataBridge, MedSync, and GreenFlow — exceeded their Q1 growth targets. Two companies are actively fundraising for Series A rounds expected to close in H2 2025.`},
      {id:'qu2',text:`New investments in Q1 2025: Inovexus made two new investments in Q1. LogiSense (logistics SaaS, pre-seed, €800K SPV, 41 LPs) and PulseAI (B2B AI infrastructure, pre-Series A, €2.5M SPV, 67 LPs — the largest SPV in Inovexus history). Both deals were oversubscribed within 72 hours of distribution.`},
      {id:'qu3',text:`Community activity Q1 2025: 4 Investment Committee sessions held. 187 startup applications reviewed. 2 investments completed. 3 LP community events (Paris, Amsterdam, Berlin). Community NPS: 74. LP reinvestment rate: 68% of LPs who have been active for 12+ months have participated in 3 or more deals.`},
      {id:'qu4',text:`Portfolio watchlist Q1 2025: One portfolio company (not disclosed publicly) is behind ARR targets and has been placed on the Inovexus active support programme. The Inovexus operations team and three mentors are engaged. A bridge round is being explored. LPs in the relevant SPV have been individually briefed. No other portfolio companies are currently flagged for concern.`},
      {id:'qu5',text:`Outlook Q2 2025: Inovexus expects to make 2–3 new investments in Q2. Pipeline is strong, with 8 companies currently in advanced IC review. Sector focus for Q2 includes B2B AI tooling, climate infrastructure, and regulated industry SaaS. The team is expanding — two new investment analysts joining in May 2025.`}
    ]
  },
  {
    id:'lp-onboarding', title:'LP Onboarding Guide', icon:'◇', chunks:[
      {id:'lo1',text:`Welcome to Inovexus. As an LP in the Inovexus community, you will receive 2–3 curated deal opportunities per month via email and the LP portal. Each opportunity includes a deal memo, company brief, founder background, and investment terms. You decide independently whether to participate in each deal — there is no obligation and no penalty for passing.`},
      {id:'lo2',text:`How to participate in a deal: When you receive a deal notification, you have a window of 10–14 days to indicate soft interest. If you wish to participate, you submit your intended amount through the Roundtable platform. Once soft commitments are collected, Inovexus will confirm the deal terms and open the formal commitment window. Wire transfers are typically requested within a 5-day window.`},
      {id:'lo3',text:`KYC and compliance: As a regulated investment platform, Inovexus is required to conduct KYC (Know Your Customer) and AML (Anti-Money Laundering) verification for all LPs. This is a one-time process completed through our compliance partner. Once verified, you do not need to repeat this process for future deals. Verification typically takes 3–5 business days.`},
      {id:'lo4',text:`Portfolio reporting: Inovexus publishes quarterly portfolio updates to all LPs. For deals you have participated in, you receive SPV-specific reporting including company KPIs, burn rate, runway, and next milestones. Annual audited accounts are provided for each SPV. Ad hoc updates are shared via the LP portal when material events occur (new funding rounds, significant customer wins, management changes).`}
    ]
  },
  {
    id:'investment-process', title:'Investment Process', icon:'◈', chunks:[
      {id:'ip1',text:`How Inovexus sources deals: Approximately 40% of deals come from inbound applications (Typeform on the website), 35% from LP and mentor referrals, and 25% from proactive sourcing by the investment team. Referral-sourced deals have a 3x higher conversion rate from application to investment versus inbound cold applications.`},
      {id:'ip2',text:`The evaluation process: Stage 1 — Initial screen (investment team review, 48 hours). Stage 2 — First call with founders (30 minutes). Stage 3 — Deep dive session with full investment team (90 minutes). Stage 4 — Reference checks and market analysis. Stage 5 — Investment Committee review and vote. The full process from application to IC decision averages 3.5 weeks.`},
      {id:'ip3',text:`What Inovexus looks for: Team quality is the primary criterion — we back founders with relevant domain expertise, previous founding experience, or exceptional execution evidence. Market size must support a €100M+ revenue opportunity. The company must show early commercial traction: paying customers, letters of intent, or a validated pilot. We do not invest in pre-idea or pre-product companies.`},
      {id:'ip4',text:`Portfolio support post-investment: Each portfolio company is assigned an Inovexus team member as a primary contact. The company gains access to the mentor network (300+ mentors across relevant domains). Inovexus facilitates introductions to potential customers, partners, and co-investors in subsequent rounds. Quarterly check-ins track progress against milestones agreed at investment.`}
    ]
  }
];

const ALL_CHUNKS = [];
DOCS.forEach(doc => {
  doc.chunks.forEach(chunk => {
    ALL_CHUNKS.push({...chunk, docId: doc.id, docTitle: doc.title, docIcon: doc.icon});
  });
});

function tokenise(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !['the','and','for','that','this','with','from','are','was','has','have','been','they','will','our','its','not','but','can','all','more','also','which','when','what','how'].includes(w));
}

function scoreChunk(chunk, queryTokens) {
  const chunkTokens = tokenise(chunk.text);
  const chunkSet = new Set(chunkTokens);
  let score = 0;
  queryTokens.forEach(qt => {
    if (chunkSet.has(qt)) score += 2;
    chunkTokens.forEach(ct => {
      if (ct.includes(qt) || qt.includes(ct)) score += 0.5;
    });
  });
  return score / Math.sqrt(chunkTokens.length + 1);
}

function retrieve(query, topK = 4) {
  const qTokens = tokenise(query);
  const scored = ALL_CHUNKS.map(chunk => ({...chunk, score: scoreChunk(chunk, qTokens)})).filter(c => c.score > 0);
  scored.sort((a,b) => b.score - a.score);
  const docCounts = {};
  const results = [];
  for (const c of scored) {
    if (!docCounts[c.docId]) docCounts[c.docId] = 0;
    if (docCounts[c.docId] < 2) {
      results.push(c);
      docCounts[c.docId]++;
    }
    if (results.length >= topK) break;
  }
  return results;
}

function buildSystemPrompt(chunks) {
  const contextBlock = chunks.map((c, i) => `[Source ${i+1}: ${c.docTitle}]\n${c.text}`).join('\n\n---\n\n');
  return `You are the Inovexus LP Investor Assistant — a knowledgeable, professional AI assistant for Limited Partners in the Inovexus fund community.

You answer using ONLY the context provided below. Be concise, accurate, and professional. Use a warm but formal tone appropriate for an investor relations context.

If the answer is partially in the context, answer what you can and clearly note what information is not available.
If the answer is not in the context at all, say: "I don't have that specific information in the current documents — please contact the Inovexus team directly."

Never invent numbers, valuations, or facts not present in the context.

CONTEXT DOCUMENTS:
${contextBlock}`;
}

async function callModel(system, messages) {
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (anthropicKey) {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': anthropicKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-latest',
        max_tokens: 800,
        system,
        messages
      })
    });
    if (!resp.ok) throw new Error(`Anthropic error ${resp.status}: ${await resp.text()}`);
    const data = await resp.json();
    return data.content?.[0]?.text || '';
  }

  if (openaiKey) {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'system', content: system }, ...messages],
        max_tokens: 800
      })
    });
    if (!resp.ok) throw new Error(`OpenAI error ${resp.status}: ${await resp.text()}`);
    const data = await resp.json();
    return data.choices?.[0]?.message?.content || '';
  }

  throw new Error('No API key configured. Set ANTHROPIC_API_KEY or OPENAI_API_KEY.');
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const query = (body.query || '').trim();
    const history = Array.isArray(body.history) ? body.history : [];

    if (!query) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Query is required' }));
      return;
    }

    const chunks = retrieve(query, 4);
    const system = buildSystemPrompt(chunks);
    const messages = history.slice(-6).concat([{ role: 'user', content: query }]);
    const answer = await callModel(system, messages);

    const sources = chunks.map(c => ({
      title: c.docTitle,
      excerpt: c.text,
      icon: c.docIcon,
      score_pct: Math.min(99, Math.round(c.score * 18 + 55))
    }));

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ answer, sources }));
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: err.message || 'Server error' }));
  }
};
