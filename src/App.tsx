/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { ShieldCheck, LayoutDashboard } from 'lucide-react';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {isAdmin ? (
        <AdminPanel onLogout={() => setIsAdmin(false)} />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              مرحباً بك في التطبيق
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              هذه هي واجهة المستخدم الرئيسية. للوصول إلى لوحة التحكم، يرجى النقر على الزر أدناه.
            </p>
          </div>

          <button
            onClick={() => setIsAdmin(true)}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-lg rounded-full hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 focus:ring-offset-slate-900"
          >
            <span className="mr-2">الدخول إلى لوحة التحكم</span>
            <LayoutDashboard className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
          </button>

          <div className="absolute bottom-8 text-slate-500 text-sm flex items-center gap-2">
            <ShieldCheck size={16} />
            <span>نظام آمن ومحمي</span>
          </div>
        </div>
      )}
    </div>
  );
}
