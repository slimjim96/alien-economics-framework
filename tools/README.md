# Tools Roadmap
### *From Transmission to Application — Building the Instruments*

---

> *"The alien understood the system in theory. The next step is building tools that allow humans — and eventually others — to navigate it in practice."*

---

## Vision

The concepts in this framework are educational. But education without application has limited impact. The tools described here are intended to translate the philosophical understanding of how wealth-building actually works into interactive, calculable, and personalized instruments.

These tools do not yet exist. This document is the roadmap.

---

## Planned Tools

### 1. The Cantillon Position Calculator
**Status:** Planned  
**Purpose:** Given a set of asset holdings (or starting capital), estimate where in the Cantillon sequence a user currently sits — and model the impact of repositioning closer to capital creation.

**Inputs:**
- Current asset mix (% cash, % equities, % real estate, % business ownership)
- Net worth
- Annual income (labor vs. passive)
- Access to institutional credit (yes/no, at what rate)

**Outputs:**
- "Cantillon Score" — a measure of proximity to capital markets
- Estimated annual purchasing power lost to inflation vs. assets
- Recommended structural shifts to improve score

---

### 2. Cash vs. Wealth Visualizer
**Status:** Planned  
**Purpose:** Side-by-side comparison of holding cash versus deploying into specific asset classes over user-defined time horizons, with inflation adjustment.

**Inputs:**
- Starting capital amount
- Time horizon (1–30 years)
- Asset class comparison selection
- Expected inflation rate
- Expected asset class returns

**Outputs:**
- Interactive compounding chart (nominal and real)
- Year-by-year breakdown of purchasing power, asset value, income generated
- Breakeven analysis: at what return does an asset class outperform inflation?

---

### 3. Entity Architecture Selector
**Status:** Planned  
**Purpose:** Based on a user's situation (income, assets, objectives, state of residence), recommend the optimal legal entity structure and estimate the tax savings versus individual filing.

**Inputs:**
- Current income (labor and passive)
- Estimated capital gains per year
- Type of assets held or planned
- State of residence
- Estimated investment timeline

**Outputs:**
- Recommended entity types (LLC, S-Corp, C-Corp, Trust, combinations)
- Estimated annual tax difference vs. individual filing
- Disclaimer to consult qualified tax counsel (always)

---

### 4. Leverage Stress Tester
**Status:** Planned  
**Purpose:** Model the impact of various leverage ratios on portfolio outcomes — including worst-case scenarios that trigger forced liquidation.

**Inputs:**
- Asset value
- Current or proposed debt amount
- Debt service terms (rate, amortization)
- Asset income (rents, dividends, etc.)
- Asset volatility assumption

**Outputs:**
- Debt service coverage ratio
- Forced liquidation trigger point (what price decline causes problems)
- Return amplification table (how leverage affects returns at various scenarios)
- Recommendation: safe leverage zone, caution zone, danger zone

---

### 5. Buy, Borrow, Die Simulator
**Status:** Planned  
**Purpose:** Model the tax implications of three strategies — sell and pay tax, borrow and pay interest, and hold to death with stepped-up basis — over a user-defined time horizon.

**Inputs:**
- Asset value and cost basis
- Annual appreciation rate
- Borrowing rate available
- Marginal tax rate
- Time horizon
- Estate value (for stepped-up basis calculation)

**Outputs:**
- After-tax wealth comparison across all three strategies
- Year-by-year asset value, loan balance, tax liability
- Net wealth at end of each strategy's horizon
- Crossover points where strategies shift in relative advantage

---

### 6. Five-Year Framework Tracker
**Status:** Planned  
**Purpose:** An interactive dashboard that tracks portfolio composition, income generation, leverage levels, and tax efficiency against the five-year strategic framework targets.

**Inputs:**
- Quarterly portfolio snapshots (assets, liabilities, income)
- Tax year data

**Outputs:**
- Progress against framework milestones
- Deviation alerts when metrics fall outside target ranges
- Projection to Year 5 based on current trajectory

---

## Technology Stack (Proposed)

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | React / TypeScript | Component reusability, strong typing |
| Visualization | D3.js or Recharts | Complex financial chart requirements |
| State Management | Zustand or Redux | Predictable state for complex calculators |
| Backend (if needed) | Node.js / Express | API for data persistence and user accounts |
| Database (if needed) | PostgreSQL | Relational data for portfolio tracking |
| Deployment | Vercel / Railway | Low-friction deployment |

All tools should be operable client-side without an account for the base use case. Account creation enables saving and tracking over time.

---

## Design Principles

1. **No financial advice** — Every tool output includes a clear disclaimer. These are educational models, not recommendations.
2. **Show the math** — Every calculated output should be expandable to show the underlying calculation. Users should understand *how* the number was reached.
3. **Conservative defaults** — Default assumptions should use conservative estimates (higher inflation, lower returns, higher vacancy rates). Optimism is the user's choice.
4. **Mobile-first** — Financial tools are increasingly used on mobile devices. All tools should be functional on phone-sized screens.
5. **Accessible** — WCAG 2.1 AA compliance minimum. Financial literacy should not be gated by disability.

---

## Contributing to Tools

If you are a developer interested in building any of these tools, see [`CONTRIBUTING.md`](../CONTRIBUTING.md) for guidelines on how to contribute.

Start with the **Cash vs. Wealth Visualizer** — it has the clearest specification and the broadest educational value.

---

*This document is a living roadmap. Tools will be added, reprioritized, and updated as the project evolves.*
