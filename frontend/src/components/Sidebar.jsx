import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard, CalendarCheck, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Students', icon: <Users size={20} />, path: '/students' },
    { name: 'Fees Management', icon: <CreditCard size={20} />, path: '/fees' },
    { name: 'Attendance', icon: <CalendarCheck size={20} />, path: '/attendance' },
  ];

  return (
    <div className="w-64 bg-apexBg border-r border-gray-800 h-screen fixed flex flex-col">
      <div className="p-6 flex justify-center border-b border-gray-800">
        <div className="text-2xl font-bold tracking-wider">
          <span className="text-apexOrange">APEX</span> <span className="text-white text-2lg">ACADEMY</span>
        </div>
      </div>

      <nav className="flex-1 mt-6">
        <ul className="flex flex-col gap-2 px-4">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-apexRed text-white font-semibold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 w-full rounded-lg text-gray-400 hover:bg-gray-800 hover:text-apexRed transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
