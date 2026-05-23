export type PillarSlug =
  | 'revenue-growth'
  | 'profitability'
  | 'cash-flow'
  | 'balance-sheet'
  | 'liquidity'
  | 'return-on-capital'
  | 'operational-efficiency'

export interface PillarMetric {
  label: string
  value: string
  description: string
}

export interface KeyTerm {
  term: string
  definition: string
}

export interface Pillar {
  id: number
  slug: PillarSlug
  title: string
  subtitle: string
  description: string
  color: string
  colorDark: string
  bgGradient: string
  emoji: string
  metrics: PillarMetric[]
  keyTerms: KeyTerm[]
  takeaways: string[]
  benchmark: string
  kidExplain: string
}

export const pillars: Pillar[] = [
  {
    id: 1,
    slug: 'revenue-growth',
    title: 'Revenue Growth',
    subtitle: 'The Engine of Value Creation',
    description:
      'Consistent top-line growth signals market demand, pricing power, and competitive advantage. A company that can grow revenue year after year — especially profitably — builds compounding value over time. Investors pay premium multiples for reliable, durable growth because the math of compounding is relentless.',
    color: '#10b981',
    colorDark: '#065f46',
    bgGradient: 'from-emerald-950 to-slate-950',
    emoji: '📈',
    metrics: [
      { label: 'YoY Growth Rate', value: '> 10%', description: 'Year-over-year revenue increase — below 5% is stagnation in a growing market' },
      { label: '5-Year CAGR', value: '> 8%', description: 'Compound Annual Growth Rate sustained for 5+ years indicates structural strength' },
      { label: 'Recurring Revenue %', value: '> 60%', description: 'Subscription/contract revenue reduces uncertainty and supports higher valuations' },
    ],
    keyTerms: [
      { term: 'Organic Growth', definition: 'Revenue increase from existing operations — not from acquisitions, which can mask underlying weakness' },
      { term: 'TAM', definition: 'Total Addressable Market — the ceiling of potential revenue opportunity in a market' },
      { term: 'ARR', definition: 'Annual Recurring Revenue — predictable income from subscriptions or long-term contracts' },
      { term: 'LTV:CAC Ratio', definition: 'Lifetime Value vs. Customer Acquisition Cost — measures how efficiently growth is funded' },
    ],
    takeaways: [
      'Revenue growth alone isn\'t enough — it must be profitable growth; growing while losing money is a race to insolvency',
      'Diversified revenue streams across products, geographies, and customer types dramatically reduce business risk',
      'Compounding 15% annual growth for 10 years turns $10M into $40M — the mathematics of sustained growth are extraordinary',
    ],
    benchmark: 'S&P 500 average revenue growth: ~7% annually. Elite growers (NVIDIA, Amazon) have sustained 20%+ for decades.',
    kidExplain: 'Revenue growth is like getting more customers to buy your lemonade each summer. If 10 kids bought last year and 12 buy this year, you\'re growing!',
  },
  {
    id: 2,
    slug: 'profitability',
    title: 'Profitability',
    subtitle: 'Turning Revenue Into Real Value',
    description:
      'Revenue is vanity, profit is sanity. A financially strong company maintains healthy margins across gross, operating, and net levels — demonstrating pricing power and cost discipline. Without profitability, growth only speeds the drain. Margins are the moat made visible.',
    color: '#f59e0b',
    colorDark: '#78350f',
    bgGradient: 'from-amber-950 to-slate-950',
    emoji: '💰',
    metrics: [
      { label: 'Gross Margin', value: '> 40%', description: 'Revenue minus cost of goods — the raw measure of product-level economics' },
      { label: 'Operating Margin', value: '> 15%', description: 'Profit from core operations before interest and taxes' },
      { label: 'Net Margin', value: '> 10%', description: 'Bottom-line profit after all expenses, interest, and taxes' },
    ],
    keyTerms: [
      { term: 'Gross Margin', definition: '(Revenue − COGS) ÷ Revenue — measures production efficiency and pricing power' },
      { term: 'EBITDA', definition: 'Earnings Before Interest, Taxes, Depreciation & Amortization — a proxy for operating cash generation' },
      { term: 'Operating Leverage', definition: 'When revenue grows faster than fixed costs, margins expand rapidly — the profit multiplier' },
      { term: 'Pricing Power', definition: 'Ability to raise prices without losing meaningful customer volume — the hallmark of a moat' },
    ],
    takeaways: [
      'High gross margins create a buffer to invest in R&D, marketing, and talent — companies with 60%+ gross margins can afford to experiment',
      'Operating leverage means that after fixed costs are covered, incremental revenue flows almost entirely to the bottom line',
      'Net margin shows what\'s left after every creditor, employee, and government gets their share — this is true shareholder wealth',
    ],
    benchmark: 'Apple gross margin ~45%, Microsoft ~70%, Google operating margin ~27%. Most S&P 500 companies net margin ~9%.',
    kidExplain: 'If you sell a lemonade for $1 but spend 40¢ on lemons and sugar, your profit is 60¢. Profitability means keeping as much of each dollar as possible!',
  },
  {
    id: 3,
    slug: 'cash-flow',
    title: 'Cash Flow',
    subtitle: 'The Lifeblood of the Business',
    description:
      'Cash is king. A company can show accounting profits while dying from cash starvation. Free Cash Flow — what remains after maintaining and growing the business — is the truest measure of financial health. It funds dividends, buybacks, acquisitions, and the resilience to survive downturns.',
    color: '#3b82f6',
    colorDark: '#1e3a8a',
    bgGradient: 'from-blue-950 to-slate-950',
    emoji: '💧',
    metrics: [
      { label: 'Operating Cash Flow', value: 'Positive', description: 'Cash generated from core business operations — must consistently exceed net income over time' },
      { label: 'Free Cash Flow Margin', value: '> 10%', description: 'FCF as a percentage of revenue — above 15% is exceptional and rare' },
      { label: 'FCF Conversion', value: '> 80%', description: 'FCF divided by net income — high conversion means earnings are real, not accounting artifacts' },
    ],
    keyTerms: [
      { term: 'Free Cash Flow', definition: 'Operating Cash Flow minus Capital Expenditures — the cash truly available to allocate' },
      { term: 'CapEx', definition: 'Capital Expenditures — investments in physical assets needed to maintain or grow the business' },
      { term: 'Working Capital', definition: 'Current assets minus current liabilities — the cash tied up in running the day-to-day business' },
      { term: 'Cash Conversion Cycle', definition: 'Days to turn raw materials into cash from customers — shorter cycles are healthier' },
    ],
    takeaways: [
      'Companies can manipulate GAAP earnings through accounting choices; cash flow is objective and far harder to fake',
      'Negative FCF isn\'t always bad — hypergrowth companies deliberately reinvest everything; the question is whether the reinvestment earns a return',
      'FCF is the raw material of capital allocation: dividends, buybacks, debt paydown, and acquisitions all come from here',
    ],
    benchmark: 'Microsoft FCF margin consistently above 30%. Apple generates $100B+ in FCF annually. Most companies below 5%.',
    kidExplain: 'Cash flow is like your allowance after chores. You might earn $10 (revenue) but spend $3 on supplies. The $7 left is free cash — yours to keep or reinvest!',
  },
  {
    id: 4,
    slug: 'balance-sheet',
    title: 'Balance Sheet Strength',
    subtitle: 'Fortifying Assets Against Liabilities',
    description:
      'The balance sheet tells you what a company owns versus what it owes. A fortress balance sheet — with manageable debt, strong equity, and ample cash — gives a company the resilience to survive recessions, fund acquisitions, and take risks competitors cannot afford.',
    color: '#8b5cf6',
    colorDark: '#3b0764',
    bgGradient: 'from-violet-950 to-slate-950',
    emoji: '⚖️',
    metrics: [
      { label: 'Debt-to-Equity', value: '< 1.0×', description: 'Total debt divided by shareholder equity — below 0.5× is conservative; above 2× is high risk' },
      { label: 'Net Cash Position', value: 'Positive', description: 'Cash and equivalents minus total debt — being net cash means no existential risk from debt' },
      { label: 'Interest Coverage', value: '> 5×', description: 'EBIT divided by interest expense — below 3× signals distress' },
    ],
    keyTerms: [
      { term: 'Leverage', definition: 'Use of borrowed money to amplify returns — and magnify losses in equal proportion' },
      { term: 'Book Value', definition: 'Total assets minus total liabilities — the accounting net worth, often far from market value' },
      { term: 'Net Cash', definition: 'Cash and short-term investments minus all debt — the cleanest measure of financial cushion' },
      { term: 'Covenant', definition: 'Conditions lenders impose; violation can trigger immediate repayment demands' },
    ],
    takeaways: [
      'Excessive debt amplifies losses in downturns — many companies fail not from bad products but from overleveraged balance sheets during recessions',
      'A net-cash company can weather any storm: it could theoretically repay all debt tomorrow and still operate',
      'Strong balance sheets allow opportunistic acquisitions at distressed prices when overleveraged competitors are forced to sell assets',
    ],
    benchmark: 'Berkshire Hathaway maintains $150B+ in cash. Apple carries net cash despite $100B+ in debt due to even larger cash reserves.',
    kidExplain: 'The balance sheet is like your piggy bank vs. your debts. If you have $50 saved and owe a friend $10, your "net" is $40. Strong companies have way more saved than they owe!',
  },
  {
    id: 5,
    slug: 'liquidity',
    title: 'Liquidity',
    subtitle: 'Surviving the Short Term to Win the Long',
    description:
      'Liquidity is about short-term survival. A company must always be able to pay its bills, employees, and creditors. Without sufficient liquid assets, even deeply profitable businesses can collapse — a lesson painfully demonstrated by Lehman Brothers in 2008.',
    color: '#06b6d4',
    colorDark: '#164e63',
    bgGradient: 'from-cyan-950 to-slate-950',
    emoji: '🌊',
    metrics: [
      { label: 'Current Ratio', value: '> 2.0×', description: 'Current assets ÷ current liabilities — above 2× means comfortable short-term solvency' },
      { label: 'Quick Ratio', value: '> 1.0×', description: 'Liquid assets only (excludes inventory) — the acid test of immediate ability to pay' },
      { label: 'Cash Runway', value: '> 12 months', description: 'Months of operations current cash can fund without new revenue' },
    ],
    keyTerms: [
      { term: 'Current Ratio', definition: 'Current assets ÷ current liabilities — the broad measure of short-term solvency' },
      { term: 'Quick Ratio', definition: '(Cash + receivables) ÷ current liabilities — excludes inventory for a stricter test' },
      { term: 'Liquidity Trap', definition: 'When a solvent company cannot convert assets to cash fast enough to meet obligations' },
      { term: 'Revolving Credit', definition: 'A credit line that acts as a liquidity safety net — available when needed, repaid when not' },
    ],
    takeaways: [
      'Lehman Brothers was technically "profitable" days before its collapse — it had insufficient liquid assets to survive a confidence crisis',
      'Too much liquidity is also inefficient — excess idle cash earns nothing and could be deployed for shareholders',
      'Credit facilities and revolving lines of credit are liquidity insurance — the premium is small compared to the protection provided',
    ],
    benchmark: 'Apple maintains $50B+ in short-term liquidity. Healthy industrial companies target 1.5–2.5× current ratio.',
    kidExplain: 'Liquidity is like having enough quarters for the vending machine right now. You might own a house (big asset), but if you have no quarters, you go hungry today!',
  },
  {
    id: 6,
    slug: 'return-on-capital',
    title: 'Return on Capital',
    subtitle: 'The Quality of Every Dollar Deployed',
    description:
      'The best businesses don\'t just generate profit — they generate extraordinary returns on every dollar of capital invested. Return on Invested Capital (ROIC) above the cost of capital is the mathematical proof of a durable competitive advantage, or economic moat.',
    color: '#f97316',
    colorDark: '#7c2d12',
    bgGradient: 'from-orange-950 to-slate-950',
    emoji: '🎯',
    metrics: [
      { label: 'ROIC', value: '> 15%', description: 'Return on Invested Capital — the king of financial metrics for long-term investors' },
      { label: 'ROE', value: '> 20%', description: 'Return on Equity — profitability per dollar of shareholder capital' },
      { label: 'ROIC − WACC Spread', value: 'Positive', description: 'The spread above cost of capital is the purest measure of value creation' },
    ],
    keyTerms: [
      { term: 'ROIC', definition: 'Net Operating Profit After Tax ÷ Invested Capital — how much the business earns on all capital deployed' },
      { term: 'WACC', definition: 'Weighted Average Cost of Capital — the minimum return needed to justify investment; the hurdle rate' },
      { term: 'Economic Moat', definition: 'Sustainable competitive advantage that protects high returns from competition over years or decades' },
      { term: 'Capital Allocation', definition: 'How management deploys FCF — the single biggest driver of long-term shareholder value' },
    ],
    takeaways: [
      'ROIC > WACC creates value; ROIC < WACC destroys it — a company growing rapidly while earning below its cost of capital is destroying shareholder wealth',
      'Compounding 25% ROIC for 20 years turns $1 of capital into $87 — this is why Buffett obsesses over returns on capital above all else',
      'The economic moat is the mechanism protecting ROIC: brand, network effects, switching costs, cost advantages, regulatory barriers',
    ],
    benchmark: 'Visa and Mastercard ROIC 30%+. Apple 50%+. Median S&P 500 company ~10–12%. Cost of capital is typically 7–10%.',
    kidExplain: 'If you invest $10 in a lemonade stand and make $3 profit, your return is 30%. Return on capital asks: how much do you earn for every dollar you put in?',
  },
  {
    id: 7,
    slug: 'operational-efficiency',
    title: 'Operational Efficiency',
    subtitle: 'Extracting Maximum Value From Every Dollar',
    description:
      'Efficient companies extract maximum output from every dollar of cost and every asset on their books. They manage working capital tightly, run lean operations, and continuously optimize processes — building a cost advantage that compounds into structural competitive strength.',
    color: '#ec4899',
    colorDark: '#831843',
    bgGradient: 'from-pink-950 to-slate-950',
    emoji: '⚙️',
    metrics: [
      { label: 'Asset Turnover', value: '> 1.0×', description: 'Revenue generated per dollar of assets — how hard the asset base is working' },
      { label: 'Inventory Days', value: 'Falling', description: 'Days to sell through inventory — lower is faster and leaner' },
      { label: 'SG&A / Revenue', value: '< 20%', description: 'Overhead as a share of revenue — disciplined companies keep this flat as they scale' },
    ],
    keyTerms: [
      { term: 'Asset Turnover', definition: 'Revenue ÷ Total Assets — measures how efficiently assets generate sales' },
      { term: 'Operating Leverage', definition: 'Fixed costs spread over more revenue = margins that expand faster than revenue growth' },
      { term: 'Cash Conversion Cycle', definition: 'Days inventory + days receivables − days payable — how long cash is tied up in operations' },
      { term: 'SG&A', definition: 'Selling, General & Administrative — the overhead of running the business, not making the product' },
    ],
    takeaways: [
      'Amazon built an empire on razor-thin retail margins through extreme operational efficiency — proving that scale + efficiency > margin alone',
      'Operating leverage creates an inflection point where incremental revenue becomes nearly pure profit after fixed costs are absorbed',
      'A negative cash conversion cycle (Amazon, Dell) means customers pay before suppliers are paid — the business is funded by its own customers',
    ],
    benchmark: 'Amazon cash conversion cycle is often negative. Walmart turns inventory in 42 days. Apple generates $5.50 of revenue per $1 of assets.',
    kidExplain: 'Efficiency is like making your lemonade stand run smoothly — buying lemons in bulk so they\'re cheaper, making them quickly, and not wasting any. More lemonade, less effort!',
  },
]
