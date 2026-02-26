import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Trash2, Edit, Search, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';

interface UserManagementProps {
  users: User[];
  onDeleteUser: (id: string) => void;
  onUpdateUser: (user: User) => void;
}

export const UserManagement: React.FC<UserManagementProps> = ({ users, onDeleteUser, onUpdateUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>(users);

  useEffect(() => {
    setFilteredUsers(
      users.filter((user) =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [users, searchTerm]);

  return (
    <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">إدارة المستخدمين</h2>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <UserPlus size={18} />
          <span>إضافة مستخدم</span>
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="بحث عن مستخدم..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-800 text-white pr-10 pl-4 py-3 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-right"
          dir="rtl"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right" dir="rtl">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm">
              <th className="pb-3 pr-4">المستخدم</th>
              <th className="pb-3">البريد الإلكتروني</th>
              <th className="pb-3">الدور</th>
              <th className="pb-3">الحالة</th>
              <th className="pb-3 pl-4">إجراءات</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {filteredUsers.map((user) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 pr-4 font-medium text-white">{user.username}</td>
                <td className="py-4">{user.email}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' :
                    user.role === 'vip' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-slate-700 text-slate-400'
                  }`}>
                    {user.role === 'admin' ? 'مسؤول' : user.role === 'vip' ? 'VIP' : 'مستخدم'}
                  </span>
                </td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    user.subscriptionStatus === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {user.subscriptionStatus === 'active' ? 'نشط' : 'غير نشط'}
                  </span>
                </td>
                <td className="py-4 pl-4 flex gap-2 justify-end">
                  <button
                    onClick={() => onUpdateUser(user)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-blue-400 transition-colors"
                    title="تعديل"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => onDeleteUser(user.id)}
                    className="p-2 hover:bg-slate-700 rounded-lg text-red-400 transition-colors"
                    title="حذف"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
