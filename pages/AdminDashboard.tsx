import { useState } from 'react';
import { DashboardSidebar } from '../src/app/components/dashboard/DashboardSidebar';
import { DashboardHeader } from '../src/app/components/dashboard/DashboardHeader';
import { KPICard } from '../src/components/dashboard/KPICard';
import { RevenueChart } from '../src/components/dashboard/RevenueChart';
import { OrdersChart } from '../src/components/dashboard/OrdersChart';
import { RecentOrdersTable } from '../src/components/dashboard/RecentOrdersTable';
import { TopProductsWidget } from '../src/components/dashboard/TopProductsWidget';
import { ActivityWidget } from '../src/components/dashboard/ActivityWidget';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Factory,
  AlertTriangle,
  Truck,
  Users,
  TrendingUp,
} from 'lucide-react';
import {
  NotificationItem,
  OrderSummary,
  TopProduct,
  ActivityItem,
  RevenueChartData,
} from '../types/dashboard';

export function AdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Mock Data
  const notifications: NotificationItem[] = [
    {
      id: '1',
      type: 'warning',
      title: 'Stock Bajo',
      message: 'Camiseta Polo Blanca tiene solo 5 unidades en inventario',
      timestamp: 'Hace 5 minutos',
      read: false,
    },
    {
      id: '2',
      type: 'success',
      title: 'Pago Recibido',
      message: 'Cliente María González ha realizado pago de $450.000',
      timestamp: 'Hace 15 minutos',
      read: false,
    },
    {
      id: '3',
      type: 'info',
      title: 'Nueva Producción',
      message: 'Taller Confecciones SAS ha iniciado orden #ORD-2024-145',
      timestamp: 'Hace 1 hora',
      read: true,
    },
  ];

  const recentOrders: OrderSummary[] = [
    {
      id: '1',
      orderId: 'ORD-2024-156',
      customer: 'María González',
      reference: 'Camisetas Polo x50',
      status: 'in_production',
      paymentStatus: 'partial',
      amount: 450000,
      date: '2024-05-10',
      deliveryDate: '2024-05-15',
    },
    {
      id: '2',
      orderId: 'ORD-2024-155',
      customer: 'Carlos Rodríguez',
      reference: 'Uniformes Empresariales x30',
      status: 'pending',
      paymentStatus: 'pending',
      amount: 890000,
      date: '2024-05-10',
      deliveryDate: '2024-05-18',
    },
    {
      id: '3',
      orderId: 'ORD-2024-154',
      customer: 'Ana Martínez',
      reference: 'Camisetas Deportivas x100',
      status: 'ready',
      paymentStatus: 'paid',
      amount: 1250000,
      date: '2024-05-09',
      deliveryDate: '2024-05-12',
    },
    {
      id: '4',
      orderId: 'ORD-2024-153',
      customer: 'Luis Hernández',
      reference: 'Polos Promocionales x75',
      status: 'delivered',
      paymentStatus: 'paid',
      amount: 675000,
      date: '2024-05-08',
      deliveryDate: '2024-05-11',
    },
  ];

  const topProducts: TopProduct[] = [
    {
      id: '1',
      name: 'Camiseta Polo Premium',
      category: 'Polos',
      unitsSold: 234,
      revenue: 2340000,
      trend: 15,
    },
    {
      id: '2',
      name: 'Camiseta Cuello Redondo',
      category: 'Camisetas',
      unitsSold: 189,
      revenue: 1890000,
      trend: 8,
    },
    {
      id: '3',
      name: 'Uniforme Empresarial',
      category: 'Uniformes',
      unitsSold: 156,
      revenue: 3120000,
      trend: -5,
    },
    {
      id: '4',
      name: 'Camiseta Deportiva Pro',
      category: 'Deportiva',
      unitsSold: 142,
      revenue: 1704000,
      trend: 12,
    },
    {
      id: '5',
      name: 'Polo Piqué Classic',
      category: 'Polos',
      unitsSold: 128,
      revenue: 1536000,
      trend: 3,
    },
  ];

  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'sale',
      title: 'Nueva venta registrada',
      description: 'Pedido #ORD-2024-156 por $450.000',
      timestamp: 'Hace 5 minutos',
      user: 'Admin',
    },
    {
      id: '2',
      type: 'production',
      title: 'Producción iniciada',
      description: 'Taller Confecciones SAS - 50 unidades',
      timestamp: 'Hace 15 minutos',
      user: 'Sistema',
    },
    {
      id: '3',
      type: 'payment',
      title: 'Pago recibido',
      description: 'María González - $450.000',
      timestamp: 'Hace 30 minutos',
      user: 'Admin',
    },
    {
      id: '4',
      type: 'delivery',
      title: 'Entrega completada',
      description: 'Pedido #ORD-2024-153 entregado',
      timestamp: 'Hace 1 hora',
      user: 'Domiciliario 1',
    },
    {
      id: '5',
      type: 'alert',
      title: 'Alerta de stock',
      description: 'Camiseta Polo Blanca - Stock crítico',
      timestamp: 'Hace 2 horas',
      user: 'Sistema',
    },
  ];

  const revenueData: RevenueChartData[] = [
    { month: 'Ene', revenue: 4200000, expenses: 2100000, profit: 2100000 },
    { month: 'Feb', revenue: 3800000, expenses: 2300000, profit: 1500000 },
    { month: 'Mar', revenue: 5100000, expenses: 2400000, profit: 2700000 },
    { month: 'Abr', revenue: 4600000, expenses: 2200000, profit: 2400000 },
    { month: 'May', revenue: 6200000, expenses: 2600000, profit: 3600000 },
    { month: 'Jun', revenue: 5800000, expenses: 2500000, profit: 3300000 },
  ];

  const ordersChartData = [
    { name: 'Pendientes', value: 12, color: '#f59e0b' },
    { name: 'En Producción', value: 8, color: '#3b82f6' },
    { name: 'Listos', value: 15, color: '#10b981' },
    { name: 'Entregados', value: 45, color: '#6b7280' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        onCollapse={setSidebarCollapsed}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main Content */}
      <div
        className="transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? 80 : 280 }}
      >
        {/* Header */}
        <DashboardHeader sidebarCollapsed={sidebarCollapsed} notifications={notifications} />

        {/* Content */}
        <main className="pt-16 p-6">
          {/* KPIs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <KPICard
              title="Ventas del Día"
              value="$2.4M"
              subtitle="COP"
              icon={DollarSign}
              trend={12.5}
              trendLabel="vs ayer"
              color="green"
              delay={0}
            />
            <KPICard
              title="Pedidos Activos"
              value="35"
              subtitle="pedidos"
              icon={ShoppingCart}
              trend={8.2}
              trendLabel="vs semana anterior"
              color="blue"
              delay={0.1}
            />
            <KPICard
              title="En Producción"
              value="12"
              subtitle="talleres activos"
              icon={Factory}
              trend={-3.1}
              trendLabel="vs mes anterior"
              color="purple"
              delay={0.2}
            />
            <KPICard
              title="Stock Crítico"
              value="8"
              subtitle="productos"
              icon={AlertTriangle}
              trend={-15}
              trendLabel="vs semana anterior"
              color="red"
              delay={0.3}
            />
          </div>

          {/* Secondary KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <KPICard
              title="Entregas Hoy"
              value="24"
              subtitle="pedidos"
              icon={Truck}
              trend={5.3}
              trendLabel="vs ayer"
              color="orange"
              delay={0.4}
            />
            <KPICard
              title="Clientes Activos"
              value="156"
              subtitle="clientes"
              icon={Users}
              trend={18.7}
              trendLabel="vs mes anterior"
              color="pink"
              delay={0.5}
            />
            <KPICard
              title="Ventas Mensuales"
              value="$6.2M"
              subtitle="COP"
              icon={TrendingUp}
              trend={23.1}
              trendLabel="vs mes anterior"
              color="green"
              delay={0.6}
            />
            <KPICard
              title="Productos"
              value="245"
              subtitle="en catálogo"
              icon={Package}
              trend={4.2}
              trendLabel="productos nuevos"
              color="blue"
              delay={0.7}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <RevenueChart data={revenueData} />
            <OrdersChart data={ordersChartData} />
          </div>

          {/* Tables and Widgets Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders - Takes 2 columns */}
            <div className="lg:col-span-2">
              <RecentOrdersTable orders={recentOrders} />
            </div>

            {/* Widgets Column */}
            <div className="space-y-6">
              <TopProductsWidget products={topProducts} />
              <ActivityWidget activities={activities} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
