// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📊 DASHBOARD TYPES - SURTITELAS ERP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface DashboardMetrics {
  sales: SalesMetrics;
  production: ProductionMetrics;
  orders: OrderMetrics;
  inventory: InventoryMetrics;
  deliveries: DeliveryMetrics;
  financial: FinancialMetrics;
}

export interface SalesMetrics {
  daily: number;
  monthly: number;
  trend: number;
  comparison: string;
  currency: string;
}

export interface ProductionMetrics {
  active: number;
  completed: number;
  pending: number;
  workshops: WorkshopStatus[];
}

export interface OrderMetrics {
  active: number;
  pending: number;
  delivered: number;
  total: number;
  trend: number;
}

export interface InventoryMetrics {
  totalProducts: number;
  lowStock: number;
  outOfStock: number;
  alerts: InventoryAlert[];
}

export interface DeliveryMetrics {
  today: number;
  inTransit: number;
  completed: number;
  pending: number;
}

export interface FinancialMetrics {
  revenue: number;
  expenses: number;
  profit: number;
  pendingPayments: number;
}

export interface WorkshopStatus {
  id: string;
  name: string;
  type: 'corte' | 'confeccion' | 'estampado' | 'bordado';
  activeOrders: number;
  status: 'active' | 'inactive' | 'delayed';
}

export interface InventoryAlert {
  id: string;
  productName: string;
  currentStock: number;
  minStock: number;
  status: 'critical' | 'warning' | 'low';
  category: string;
}

export interface OrderSummary {
  id: string;
  orderId: string;
  customer: string;
  reference: string;
  status: 'pending' | 'in_production' | 'ready' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'partial' | 'pending';
  amount: number;
  date: string;
  deliveryDate: string;
}

export interface ProductionOrder {
  id: string;
  workshop: string;
  process: string;
  quantity: number;
  status: 'assigned' | 'in_progress' | 'completed' | 'delayed';
  deliveryDate: string;
  progress: number;
}

export interface TopProduct {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  trend: number;
  image?: string;
}

export interface TopClient {
  id: string;
  name: string;
  totalOrders: number;
  totalRevenue: number;
  lastOrder: string;
  status: 'active' | 'inactive';
}

export interface ActivityItem {
  id: string;
  type: 'sale' | 'production' | 'delivery' | 'payment' | 'alert';
  title: string;
  description: string;
  timestamp: string;
  user?: string;
  metadata?: Record<string, unknown>;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

export interface RevenueChartData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  action?: {
    label: string;
    url: string;
  };
}
