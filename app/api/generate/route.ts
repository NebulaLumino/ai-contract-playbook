import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { contractType, yourRole, counterparty, dealValue, term, keyTerms, concerns } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });

    const prompt = `You are an expert contract attorney and negotiation strategist. Generate a comprehensive contract negotiation playbook for the following deal:

**Deal Overview**
- Contract Type: ${contractType} agreement
- Your Role: ${yourRole}
- Counterparty: ${counterparty || 'Not specified'}
- Deal Value: $${dealValue || 'Not specified'}
- Contract Term: ${term}
- Already Agreed Terms: ${keyTerms || 'None yet — starting from scratch'}
- Key Concerns: ${concerns || 'Not specified'}

Generate a comprehensive negotiation playbook in markdown format:

1. **Executive Summary** — Overview of the deal, key leverage points, and strategic objectives
2. **Critical Clauses by Priority** — The ${contractType} agreement's most important clauses ranked by impact:
   - For ${yourRole}s: key protections and favorable positions
   - For ${yourRole}s: red lines and must-have terms
3. **Clause-by-Clause Negotiation Strategy:**
   - **Scope of Work / Deliverables** — What to include, exclusions, change orders
   - **Payment & Pricing** — Payment terms, milestones, late payment penalties, currency
   - **Intellectual Property** — Ownership, license grants, work-for-hire clauses
   - **Liability & Indemnification** — Caps, carve-outs, mutual vs. one-sided indemnification
   - **Confidentiality** — Term of confidentiality, permitted disclosures, return of information
   - **Representations & Warranties** — What to include, qualifiers, survival periods
   - **Termination** — Termination for cause, termination for convenience, cure periods
   - **Force Majeure** — What's covered, notice requirements, termination rights
   - **Dispute Resolution** — Mediation vs. arbitration vs. litigation, governing law, venue
   - **Assignment & Subcontracting** — Restrictions, consent requirements
4. **Counterparty Analysis** — Typical positions they may take and how to respond
5. **Walk-Away Points** — Specific terms where you should be willing to walk away
6. **Relationship Considerations** — How to balance hard negotiating with maintaining the relationship
7. **Best and Final Offer Strategy** — At what point to go to BAFO
8. **Key Red Flags to Avoid** — Dangerous clauses often buried in ${contractType} agreements

Format with clear headers and actionable language. Include specific clause language suggestions where useful.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
        max_tokens: 2500,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API request failed');
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
