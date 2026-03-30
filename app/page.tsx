'use client';

import { useState } from 'react';

const ACCENT = 'text-orange-400';

export default function ContractPlaybookPage() {
  const [contractType, setContractType] = useState('services');
  const [yourRole, setYourRole] = useState('seller');
  const [counterparty, setCounterparty] = useState('');
  const [dealValue, setDealValue] = useState('');
  const [term, setTerm] = useState('1_year');
  const [keyTerms, setKeyTerms] = useState('');
  const [concerns, setConcerns] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contractType, yourRole, counterparty, dealValue, term, keyTerms, concerns }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Failed to generate contract playbook. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold ${ACCENT} mb-2`}>AI Contract Playbook</h1>
          <p className="text-gray-400">Contract negotiation playbook & clause analyzer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Contract Type</label>
              <select value={contractType} onChange={e => setContractType(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500">
                <option value="services">Services Agreement</option>
                <option value="saas">SaaS / Technology</option>
                <option value="nda">NDA / Confidentiality</option>
                <option value="employment">Employment</option>
                <option value="licensing">Licensing</option>
                <option value="partnership">Partnership / JV</option>
                <option value="supply">Supply / Purchase</option>
                <option value="lease">Lease</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Your Role</label>
              <select value={yourRole} onChange={e => setYourRole(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500">
                <option value="seller">Seller / Service Provider</option>
                <option value="buyer">Buyer / Customer</option>
                <option value="licensor">Licensor</option>
                <option value="licensee">Licensee</option>
                <option value="landlord">Landlord</option>
                <option value="tenant">Tenant</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Counterparty Name / Description</label>
            <input type="text" value={counterparty} onChange={e => setCounterparty(e.target.value)}
              placeholder="e.g. Acme Corp, Enterprise Client"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Deal Value ($)</label>
              <input type="number" value={dealValue} onChange={e => setDealValue(e.target.value)} placeholder="e.g. 120000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Contract Term</label>
              <select value={term} onChange={e => setTerm(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500">
                <option value="month_to_month">Month-to-Month</option>
                <option value="1_year">1 Year</option>
                <option value="2_year">2 Years</option>
                <option value="3_year">3 Years</option>
                <option value="5_year">5 Years</option>
                <option value="perpetual">Perpetual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Deal Terms Already Agreed</label>
            <textarea value={keyTerms} onChange={e => setKeyTerms(e.target.value)} rows={2}
              placeholder="Any terms already negotiated or agreed upon..."
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Concerns / Priorities</label>
            <textarea value={concerns} onChange={e => setConcerns(e.target.value)} rows={2}
              placeholder="e.g. IP ownership, liability caps, termination rights, payment terms..."
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? 'Generating Contract Playbook...' : 'Generate Contract Playbook'}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm mb-6">{error}</div>}

        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT} mb-4`}>Contract Negotiation Playbook</h2>
            <div className="prose prose-invert prose-orange max-w-none text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
