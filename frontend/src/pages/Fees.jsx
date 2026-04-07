import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { RefreshCw, CheckCircle, XCircle, Search } from 'lucide-react';
import { format } from 'date-fns';

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [filterMonth, setFilterMonth] = useState(new Date().getMonth() + 1);
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFees = fees.filter(fee => 
    (fee.studentId?.name || 'Unknown').toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    fetchFees();
  }, [filterMonth, filterYear]);

  const fetchFees = async () => {
    const { data } = await api.get(`/fees?month=${filterMonth}&year=${filterYear}`);
    setFees(data);
  };

  const handleGenerate = async () => {
    if (!confirm('Generate fees for all active students for this month?')) return;
    setIsGenerating(true);
    try {
      await api.post('/fees/generate', { month: filterMonth, year: filterYear });
      fetchFees();
    } catch (e) {
      alert('Failed to generate fees');
    }
    setIsGenerating(false);
  };

  const toggleStatus = async (id) => {
    await api.patch(`/fees/${id}/status`);
    fetchFees();
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-white">Fees Management</h2>
        <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search students..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 outline-none focus:border-apexOrange"
            />
          </div>
          <div className="flex gap-2">
            <select value={filterMonth} onChange={(e) => setFilterMonth(Number(e.target.value))} className="bg-gray-800 border-none text-white rounded p-2 focus:ring-2 focus:ring-apexOrange">
              {Array.from({length: 12}, (_, i) => i + 1).map(m => <option key={m} value={m}>Month {m}</option>)}
            </select>
            <select value={filterYear} onChange={(e) => setFilterYear(Number(e.target.value))} className="bg-gray-800 border-none text-white rounded p-2 focus:ring-2 focus:ring-apexOrange">
              {[2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button onClick={handleGenerate} disabled={isGenerating} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <RefreshCw size={18} className={isGenerating ? "animate-spin" : ""} /> Generate Fees
          </button>
        </div>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-left">
          <thead className="bg-gray-800/50 border-b border-gray-700 uppercase space-y-2">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Student Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Paid Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredFees.map((fee) => (
              <tr key={fee._id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-white">{fee.studentId?.name || 'Unknown'}</td>
                <td className="px-6 py-4 text-sm font-semibold">RS {fee.amount}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    fee.status === 'Paid' ? 'bg-green-500/20 text-green-500' : 'bg-apexRed/20 text-apexRed'
                  }`}>
                    {fee.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">
                  {fee.paidAt ? format(new Date(fee.paidAt), 'MMM dd, yyyy') : '-'}
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => toggleStatus(fee._id)}
                    className={`flex items-center gap-2 text-sm font-bold transition-all ${
                      fee.status === 'Paid' ? 'text-gray-500 hover:text-white' : 'text-apexOrange hover:text-[#d18810]'
                    }`}
                  >
                    {fee.status === 'Paid' ? <XCircle size={16}/> : <CheckCircle size={16}/>}
                    Mark as {fee.status === 'Paid' ? 'Unpaid' : 'Paid'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredFees.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  {fees.length === 0 
                    ? "No fee records found for this period. Click 'Generate Fees' to create them." 
                    : "No students match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Fees;
