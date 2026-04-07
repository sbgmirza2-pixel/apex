import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, Edit, Search } from 'lucide-react';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', className: '', phone: '', monthlyFee: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    const { data } = await api.get('/students');
    setStudents(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/students', formData);
    fetchStudents();
    setShowModal(false);
    setFormData({ name: '', className: '', phone: '', monthlyFee: '' });
  };

  const handleDelete = async (id) => {
    if (confirm('Delete student?')) {
      await api.delete(`/students/${id}`);
      fetchStudents();
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-white">Students Management</h2>
        <div className="flex items-center gap-4 w-full sm:w-auto">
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
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <Plus size={18} /> Add Student
          </button>
        </div>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-left">
          <thead className="bg-gray-800/50 border-b border-gray-700 uppercase space-y-2">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Class</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Phone</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Fee</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-400 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredStudents.map((student) => (
              <tr key={student._id} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-white">{student.name}</td>
                <td className="px-6 py-4 text-sm text-gray-300">{student.className}</td>
                <td className="px-6 py-4 text-sm text-gray-300">{student.phone}</td>
                <td className="px-6 py-4 text-sm font-semibold text-apexOrange">RS {student.monthlyFee}</td>
                <td className="px-6 py-4 text-sm flex gap-3">
                  <button onClick={() => handleDelete(student._id)} className="text-gray-500 hover:text-apexRed transition-colors"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  {students.length === 0 ? "No students found. Enroll a student to get started." : "No students match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Register New Student</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Full Name" required className="input-field" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} />
              <input type="text" placeholder="Class (e.g. 10th Grade)" required className="input-field" value={formData.className} onChange={(e)=>setFormData({...formData, className: e.target.value})} />
              <input type="text" placeholder="Phone Number" required className="input-field" value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} />
              <input type="number" placeholder="Monthly Fee Limit (RS)" required className="input-field" value={formData.monthlyFee} onChange={(e)=>setFormData({...formData, monthlyFee: e.target.value})} />
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                <button type="submit" className="btn-primary">Save Student</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
