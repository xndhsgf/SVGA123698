export interface User {
  id: string;
  username: string;
  email: string; // or contact method
  role: 'admin' | 'user' | 'vip';
  subscriptionStatus: 'active' | 'inactive';
  subscriptionExpiresAt?: string;
  createdAt: string;
}

export interface LicenseKey {
  id: string;
  key: string;
  duration: '1_month' | '3_months' | '1_year' | 'lifetime';
  status: 'active' | 'used';
  usedBy?: string; // User ID
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  videoUrl?: string;
  fileUrl?: string; // For digital downloads
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Background {
  id: string;
  url: string;
  name: string;
  type: 'image' | 'video';
}

export interface SystemLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  userId?: string;
}

export interface AppSettings {
  appName: string;
  logoUrl: string;
  primaryColor: string;
  allowRegistration: boolean;
  maintenanceMode: boolean;
}
