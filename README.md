# Élite Match — Matchmaker Dashboard MVP

Premium internal SaaS dashboard for Indian matchmaking professionals. Built with Next.js 15, TypeScript, Tailwind CSS, shadcn-style UI, weighted matching engine, and OpenAI-powered match insights.

## Demo Credentials

| Field    | Value        |
|----------|--------------|
| Username | `matchmaker` |
| Password | `password123`|

## Quick Start

```bash
npm install
cp .env.example .env.local   # optional: add OPENAI_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → redirects to login.

### Regenerate JSON data

```bash
npm run generate-data
```

Creates `data/customers.json` (50 assigned customers: 25M + 25F), `data/pool-male.json` and `data/pool-female.json` (**120 profiles each** — 100+ opposite-gender pool per match run).

## Environment Variables

| Variable         | Required | Description                                      |
|------------------|----------|--------------------------------------------------|
| `OPENAI_API_KEY` | No       | Enables GPT-4o-mini insights; fallback if absent |

## Deployment (Vercel)

1. Push repository to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add `OPENAI_API_KEY` in Project → Settings → Environment Variables
4. Deploy (framework preset: Next.js)

## Architecture

```mermaid
flowchart TB
    subgraph Client
        Login[Login Page]
        Dashboard[Dashboard]
        Detail[Customer Detail]
        Analytics[Analytics]
        LS[(localStorage)]
    end

    subgraph API
        MatchesAPI["/api/matches/:id"]
        EmailAPI["/api/ai/email"]
        AnalyticsAPI["/api/analytics"]
    end

    subgraph Services
        ME[matching-engine.ts]
        AI[ai-service.ts]
        CS[customer-service.ts]
    end

    subgraph Data
        JSON[(JSON Files)]
    end

    Login --> LS
    Dashboard --> JSON
    Detail --> MatchesAPI
    MatchesAPI --> ME
    MatchesAPI --> AI
    ME --> JSON
    CS --> JSON
    EmailAPI --> AI
    Analytics --> AnalyticsAPI
    AnalyticsAPI --> CS
    Detail --> LS
```

## Project Structure

```
app/                    # Next.js App Router pages & API routes
components/             # UI, dashboard, customer, analytics, layout
lib/                    # auth, storage, utils
services/               # matching-engine, ai-service, customer-service, data-generator
data/                   # Static JSON (customers + pools)
types/                  # TypeScript interfaces
hooks/                  # Client hooks (filters)
scripts/                # Data generation script
```

## Matching Logic

Research-informed attributes from **Shaadi.com**, **Bharat Matrimony**, **Jeevansathi**, premium concierge services (**The Date Crew**), and modern Indian matchmaking:

- Education, income, religion, caste, language
- Relocation, kids preference, pets, city preference
- Lifestyle, diet, family values, career ambition, personality, profession category

### Male customer scoring (weighted 0–100)

| Factor        | Weight | Logic                                      |
|---------------|--------|--------------------------------------------|
| Kids          | 20     | Aligned `wantKids`                         |
| Religion      | 15     | Same religion                              |
| Age gap       | 15     | Younger partner preferred                  |
| City          | 12     | City / preference overlap                  |
| Income        | 12     | Partner earns ≤ client (traditional bias)  |
| Height        | 10     | Shorter partner preferred                  |
| Language      | 10     | Shared languages                           |
| Relocation    | 10     | Mutual flexibility                         |

### Female customer scoring

| Factor           | Weight | Logic                          |
|------------------|--------|--------------------------------|
| Profession       | 14     | Category compatibility map     |
| Religion         | 15     | Same religion                  |
| Kids             | 20     | Aligned preferences            |
| Education        | 12     | Tier proximity                 |
| Family values    | 12     | Values alignment               |
| City             | 12     | Geographic fit                 |
| Career ambition  | 10     | Life goals alignment           |
| Relocation       | 10     | Flexibility match              |
| Language         | 10     | Communication overlap          |
| Lifestyle        | 8      | Lifestyle harmony              |
| Personality      | 8      | Complementary types            |

Matches below **60** are hidden. Top **5** shown per customer.

Response shape:

```json
{
  "score": 92,
  "reasons": ["Aligned on children and family planning", "..."],
  "confidence": 90
}
```

## AI Integration

- **Model:** `gpt-4o-mini` via OpenAI SDK
- **Per top match:** Match summary, compatibility explanation, personalized introduction
- **Send Match:** AI-generated email subject + body
- **Caching:** In-memory cache per `customerId:matchId`
- **Fallback:** Rule-based templates when API key missing or request fails

## Features Checklist

- [x] Login with local session
- [x] Dashboard metrics, search, filters, clickable table
- [x] Customer profile + journey timeline + completeness meter
- [x] Notes (localStorage timeline)
- [x] Top 5 matches with score colors, radar, confidence
- [x] Send match modal + toast + local history
- [x] Analytics (Recharts)
- [x] Bonus: Profile strength, compatibility radar, AI panel, quick actions, activity feed

## Assumptions

1. **Single matchmaker** — one login, all 50 customers assigned to `mm-001`
2. **Static JSON** — no database; data regenerated via script
3. **Pool matching** — each customer is scored against **120** opposite-gender pool profiles (≥100 required); male → `pool-female.json`, female → `pool-male.json`. Visible on customer detail via **Opposite-Gender Match Pool** panel and `GET /api/pool/:id`.
4. **Scoring biases** — male/female logic reflects researched platform patterns, not moral prescriptions
5. **Photos** — DiceBear avatars for demo purposes
6. **PII** — all emails/phones are synthetic
7. **Auth** — client-side session only (MVP; not production security)

## License

MIT — assignment MVP.
