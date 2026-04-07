import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { DollarSign, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, collected: 0, pending: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  const cards = [
    { title: 'Total Fees Expected', amount: stats.total, icon: <DollarSign size={24} />, color: 'text-blue-500' },
    { title: 'Fees Collected', amount: stats.collected, icon: <CheckCircle size={24} />, color: 'text-apexOrange' },
    { title: 'Pending Fees', amount: stats.pending, icon: <Clock size={24} />, color: 'text-apexRed' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Overview Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="card flex items-center justify-between hover:border-gray-600 transition-colors">
            <div>
              <p className="text-sm text-gray-400 mb-1 uppercase tracking-wider">{card.title}</p>
              <h3 className="text-4xl font-bold text-white">RS {card.amount.toLocaleString()}</h3>
            </div>
            <div className={`p-4 rounded-full bg-gray-800 border border-gray-700 ${card.color}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-apexBg border border-gray-800 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
        <p className="text-gray-400">Navigate to Student Management to register new enrollments, or go to Fees to generate the current month's invoices via the generator button.</p>
      </div>
    </div>
  );
};

export default Dashboard;
