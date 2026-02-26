import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Key,
  ShoppingBag,
  ShoppingCart,
  Image as ImageIcon,
  Settings,
  FileText,
  AlertTriangle,
  LogOut,
  Plus,
  Trash2,
  Check,
  X,
  Copy
} from 'lucide-react';
import { UserManagement } from './UserManagement';
import { BrandingSettings } from './BrandingSettings';
import { User, LicenseKey, Product, Order, Background, SystemLog, AppSettings } from '../types';

// Mock Data
const MOCK_USERS: User[] = [
  { id: '1', username: 'admin', email: 'admin@example.com', role: 'admin', subscriptionStatus: 'active', createdAt: '2023-01-01' },
  { id: '2', username: 'user1', email: 'user1@example.com', role: 'user', subscriptionStatus: 'inactive', createdAt: '2023-02-15' },
  { id: '3', username: 'vip_user', email: 'vip@example.com', role: 'vip', subscriptionStatus: 'active', createdAt: '2023-03-10' },
];

const MOCK_KEYS: LicenseKey[] = [
  { id: '1', key: 'KEY-1234-5678-90AB', duration: '1_month', status: 'active', createdAt: '2023-10-01' },
  { id: '2', key: 'KEY-CDEF-1234-5678', duration: '1_year', status: 'used', usedBy: '3', createdAt: '2023-09-15' },
];

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Premium Pack 1', description: 'A collection of high quality assets', price: 19.99, category: 'Assets', imageUrl: 'https://picsum.photos/200', createdAt: '2023-10-05' },
];

const MOCK_ORDERS: Order[] = [
  { id: '1', userId: '2', productId: '1', productName: 'Premium Pack 1', amount: 19.99, status: 'pending', createdAt: '2023-10-26' },
];

const MOCK_BACKGROUNDS: Background[] = [
  { id: '1', name: 'Default Dark', url: 'https://picsum.photos/1920/1080', type: 'image' },
];

const MOCK_LOGS: SystemLog[] = [
  { id: '1', action: 'User Login', details: 'User admin logged in', timestamp: '2023-10-27 10:00:00', userId: '1' },
  { id: '2', action: 'Product Added', details: 'New product "Premium Pack 1" added', timestamp: '2023-10-27 11:30:00', userId: '1' },
];

const DEFAULT_SETTINGS: AppSettings = {
  appName: 'My App',
  logoUrl: '',
  primaryColor: '#3b82f6',
  allowRegistration: true,
  maintenanceMode: false,
};

interface AdminPanelProps {
  onLogout?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [keys, setKeys] = useState<LicenseKey[]>(MOCK_KEYS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [backgrounds, setBackgrounds] = useState<Background[]>(MOCK_BACKGROUNDS);
  const [logs, setLogs] = useState<SystemLog[]>(MOCK_LOGS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Key Generation State
  const [newKeyDuration, setNewKeyDuration] = useState<LicenseKey['duration']>('1_month');

  // Product Form State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({ name: '', price: 0, category: 'General' });

  // Background Form State
  const [newBackgroundUrl, setNewBackgroundUrl] = useState('');

  // Handlers
  const handleDeleteUser = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleGenerateKey = () => {
    const newKey: LicenseKey = {
      id: Date.now().toString(),
      key: `KEY-${Math.random().toString(36).substring(2, 10).toUpperCase()}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      duration: newKeyDuration,
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    setKeys([newKey, ...keys]);
  };

  const handleDeleteKey = (id: string) => {
    setKeys(keys.filter(k => k.id !== id));
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description || '',
      price: newProduct.price,
      category: newProduct.category || 'General',
      imageUrl: newProduct.imageUrl || 'https://picsum.photos/200',
      createdAt: new Date().toISOString(),
    };
    setProducts([product, ...products]);
    setNewProduct({ name: '', price: 0, category: 'General' });
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const handleAddBackground = () => {
    if (!newBackgroundUrl) return;
    const bg: Background = {
      id: Date.now().toString(),
      name: `Background ${backgrounds.length + 1}`,
      url: newBackgroundUrl,
      type: 'image',
    };
    setBackgrounds([...backgrounds, bg]);
    setNewBackgroundUrl('');
  };

  const handleDeleteBackground = (id: string) => {
    setBackgrounds(backgrounds.filter(b => b.id !== id));
  };

  const handleFactoryReset = () => {
    const confirmText = prompt('لإتمام عملية إعادة ضبط المصنع، اكتب "حذف الكل" في المربع أدناه:');
    if (confirmText === 'حذف الكل') {
      setUsers([]);
      setKeys([]);
      setProducts([]);
      setOrders([]);
      setBackgrounds([]);
      setLogs([]);
      alert('تمت إعادة ضبط المصنع بنجاح.');
    } else {
      alert('لم يتم الحذف. النص المدخل غير صحيح.');
    }
  };

  const tabs = [
    { id: 'users', label: 'المستخدمين', icon: Users },
    { id: 'keys', label: 'المفاتيح', icon: Key },
    { id: 'store', label: 'المتجر', icon: ShoppingBag },
    { id: 'orders', label: 'الطلبات', icon: ShoppingCart },
    { id: 'backgrounds', label: 'الخلفيات', icon: ImageIcon },
    { id: 'branding', label: 'العلامة التجارية', icon: Settings },
    { id: 'logs', label: 'السجلات', icon: FileText },
    { id: 'system', label: 'النظام', icon: AlertTriangle },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">لوحة التحكم</h1>
            <p className="text-slate-400">إدارة النظام والمستخدمين والمحتوى</p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <nav className="space-y-2 lg:col-span-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                    : 'bg-slate-900/50 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <tab.icon size={20} />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Main Content Area */}
          <main className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'users' && (
                  <UserManagement users={users} onDeleteUser={handleDeleteUser} onUpdateUser={handleUpdateUser} />
                )}

                {activeTab === 'keys' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">إدارة مفاتيح التفعيل</h2>
                    <div className="flex gap-4 items-end bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-slate-400 mb-1">مدة الاشتراك</label>
                        <select
                          value={newKeyDuration}
                          onChange={(e) => setNewKeyDuration(e.target.value as LicenseKey['duration'])}
                          className="w-full bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="1_month">شهر واحد</option>
                          <option value="3_months">3 أشهر</option>
                          <option value="1_year">سنة واحدة</option>
                          <option value="lifetime">مدى الحياة</option>
                        </select>
                      </div>
                      <button
                        onClick={handleGenerateKey}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2 h-[42px]"
                      >
                        <Plus size={18} />
                        <span>توليد مفتاح</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-right">
                        <thead>
                          <tr className="border-b border-slate-700 text-slate-400 text-sm">
                            <th className="pb-3 pr-4">المفتاح</th>
                            <th className="pb-3">المدة</th>
                            <th className="pb-3">الحالة</th>
                            <th className="pb-3">تاريخ الإنشاء</th>
                            <th className="pb-3 pl-4">إجراءات</th>
                          </tr>
                        </thead>
                        <tbody className="text-slate-300">
                          {keys.map((key) => (
                            <tr key={key.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                              <td className="py-4 pr-4 font-mono text-sm">{key.key}</td>
                              <td className="py-4">
                                {key.duration === '1_month' ? 'شهر' :
                                 key.duration === '3_months' ? '3 أشهر' :
                                 key.duration === '1_year' ? 'سنة' : 'مدى الحياة'}
                              </td>
                              <td className="py-4">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  key.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'
                                }`}>
                                  {key.status === 'active' ? 'نشط' : 'مستخدم'}
                                </span>
                              </td>
                              <td className="py-4 text-sm text-slate-500">{new Date(key.createdAt).toLocaleDateString()}</td>
                              <td className="py-4 pl-4 flex gap-2 justify-end">
                                <button
                                  onClick={() => navigator.clipboard.writeText(key.key)}
                                  className="p-2 hover:bg-slate-700 rounded-lg text-blue-400 transition-colors"
                                  title="نسخ"
                                >
                                  <Copy size={18} />
                                </button>
                                <button
                                  onClick={() => handleDeleteKey(key.id)}
                                  className="p-2 hover:bg-slate-700 rounded-lg text-red-400 transition-colors"
                                  title="حذف"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'store' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">إدارة المتجر</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700 mb-6">
                      <input
                        type="text"
                        placeholder="اسم المنتج"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      <input
                        type="number"
                        placeholder="السعر"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                        className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      <input
                        type="text"
                        placeholder="رابط الصورة"
                        value={newProduct.imageUrl || ''}
                        onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                        className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none md:col-span-2"
                      />
                      <button
                        onClick={handleAddProduct}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors md:col-span-2 flex justify-center items-center gap-2"
                      >
                        <Plus size={18} />
                        <span>إضافة منتج</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {products.map((product) => (
                        <div key={product.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 flex gap-4">
                          <img src={product.imageUrl} alt={product.name} className="w-20 h-20 object-cover rounded-md bg-slate-700" />
                          <div className="flex-1">
                            <h3 className="font-semibold text-white">{product.name}</h3>
                            <p className="text-blue-400 font-bold">${product.price}</p>
                            <p className="text-sm text-slate-400 mt-1">{product.category}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="text-red-400 hover:bg-slate-700 p-2 rounded-lg self-start"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">الطلبات</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right">
                        <thead>
                          <tr className="border-b border-slate-700 text-slate-400 text-sm">
                            <th className="pb-3 pr-4">رقم الطلب</th>
                            <th className="pb-3">المنتج</th>
                            <th className="pb-3">المبلغ</th>
                            <th className="pb-3">الحالة</th>
                            <th className="pb-3 pl-4">إجراءات</th>
                          </tr>
                        </thead>
                        <tbody className="text-slate-300">
                          {orders.map((order) => (
                            <tr key={order.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                              <td className="py-4 pr-4 font-mono text-sm">#{order.id}</td>
                              <td className="py-4">{order.productName}</td>
                              <td className="py-4 font-bold text-white">${order.amount}</td>
                              <td className="py-4">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  order.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                                  order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                                  'bg-amber-500/20 text-amber-400'
                                }`}>
                                  {order.status === 'completed' ? 'مكتمل' :
                                   order.status === 'cancelled' ? 'ملغي' : 'قيد الانتظار'}
                                </span>
                              </td>
                              <td className="py-4 pl-4 flex gap-2 justify-end">
                                {order.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => handleUpdateOrderStatus(order.id, 'completed')}
                                      className="p-2 hover:bg-emerald-900/30 rounded-lg text-emerald-400 transition-colors"
                                      title="إكمال"
                                    >
                                      <Check size={18} />
                                    </button>
                                    <button
                                      onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                                      className="p-2 hover:bg-red-900/30 rounded-lg text-red-400 transition-colors"
                                      title="إلغاء"
                                    >
                                      <X size={18} />
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeTab === 'backgrounds' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">خلفيات الموقع</h2>
                    <div className="flex gap-4 mb-6">
                      <input
                        type="text"
                        placeholder="رابط الصورة"
                        value={newBackgroundUrl}
                        onChange={(e) => setNewBackgroundUrl(e.target.value)}
                        className="flex-1 bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      <button
                        onClick={handleAddBackground}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Plus size={18} />
                        <span>إضافة</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {backgrounds.map((bg) => (
                        <div key={bg.id} className="group relative aspect-video rounded-lg overflow-hidden border border-slate-700">
                          <img src={bg.url} alt={bg.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              onClick={() => handleDeleteBackground(bg.id)}
                              className="bg-red-600/80 p-2 rounded-full text-white hover:bg-red-600 transition-colors"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'branding' && (
                  <BrandingSettings settings={settings} onUpdateSettings={setSettings} />
                )}

                {activeTab === 'logs' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">سجلات النظام</h2>
                    <div className="space-y-2">
                      {logs.map((log) => (
                        <div key={log.id} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex justify-between items-center">
                          <div>
                            <p className="font-medium text-white">{log.action}</p>
                            <p className="text-sm text-slate-400">{log.details}</p>
                          </div>
                          <span className="text-xs text-slate-500 font-mono" dir="ltr">{log.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'system' && (
                  <div className="space-y-6 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
                    <h2 className="text-xl font-semibold text-white mb-4">إعدادات النظام</h2>
                    <div className="bg-red-900/10 border border-red-900/50 p-6 rounded-lg">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-red-900/20 rounded-full text-red-500">
                          <AlertTriangle size={24} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-red-500 mb-2">منطقة الخطر</h3>
                          <p className="text-slate-400 mb-6">
                            الإجراءات هنا لا يمكن التراجع عنها. يرجى الحذر عند استخدام هذه الأدوات.
                          </p>
                          <button
                            onClick={handleFactoryReset}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors font-bold flex items-center gap-2"
                          >
                            <Trash2 size={20} />
                            <span>إعادة ضبط المصنع (حذف الكل)</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};
