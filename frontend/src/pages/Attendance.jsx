import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const Attendance = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [date]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [studentsRes, attendanceRes] = await Promise.all([
        axios.get('/students'),
        axios.get(`/attendance?date=${date}`)
      ]);
      setStudents(studentsRes.data.filter(s => s.isActive));
      setAttendanceRecords(attendanceRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data', error);
      setLoading(false);
    }
  };

  const getStudentStatus = (studentId) => {
    const record = attendanceRecords.find(r => r.studentId?._id === studentId);
    return record ? record.status : 'Unmarked';
  };

  const handleMarkAttendance = async (studentId, status) => {
    try {
      const res = await axios.post('/attendance/mark', {
        studentId,
        date,
        status
      });
      fetchData();
    } catch (error) {
      console.error('Error marking attendance', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Daily Attendance</h1>
        <div className="flex items-center gap-3">
          <label className="text-gray-400 font-semibold">Select Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-gray-800 text-white rounded-lg p-2 border border-gray-700 outline-none focus:border-apexOrange"
          />
        </div>
      </div>

      <div className="bg-apexBg overflow-hidden rounded-lg border border-gray-800 shadow-xl">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading...</div>
        ) : (
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-gray-800 uppercase text-xs text-gray-300 border-b border-gray-700">
              <tr>
                <th className="px-6 py-4 font-semibold">Student Name</th>
                <th className="px-6 py-4 font-semibold">Class</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {students.map((student) => {
                const status = getStudentStatus(student._id);
                return (
                  <tr key={student._id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-white">{student.name}</div>
                    </td>
                    <td className="px-6 py-4">{student.className}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        status === 'Present' ? 'bg-green-900/50 text-green-400 border border-green-800' :
                        status === 'Absent' ? 'bg-apexRed/20 text-apexRed border border-red-900' :
                        'bg-gray-800 text-gray-400 border border-gray-700'
                      }`}>
                        {status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleMarkAttendance(student._id, 'Present')}
                          className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                            status === 'Present' ? 'bg-green-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => handleMarkAttendance(student._id, 'Absent')}
                          className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                            status === 'Absent' ? 'bg-apexRed text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {students.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    No active students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Attendance;
