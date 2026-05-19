import { useState } from 'react';
import {
  Users,
  UserCheck,
  Package,
  Package2,
  DollarSign,
  ShoppingCart,
  Boxes,
  Factory,
  TrendingUp,
  BarChart3,
  AlertTriangle,
  TrendingDown,
  Clock,
  CheckCircle2,
  Truck,
  Star,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardGeneralProps {
  onNavigate: (moduleId: string) => void;
}

export function DashboardGeneral({ onNavigate }: DashboardGeneralProps) {
  // Datos de ejemplo para gráficos
  const ventasMesData = [
    { name: 'Ene', ventas: 45000, meta: 50000 },
    { name: 'Feb', ventas: 52000, meta: 50000 },
    { name: 'Mar', ventas: 48000, meta: 50000 },
    { name: 'Abr', ventas: 61000, meta: 55000 },
    { name: 'May', ventas: 55000, meta: 55000 },
    { name: 'Jun', ventas: 67000, meta: 60000 },
  ];

  const ventasPorCategoriaData = [
    { name: 'Camisetas Básicas', value: 35, color: '#3b82f6' },
    { name: 'Camisetas Premium', value: 25, color: '#8b5cf6' },
    { name: 'Polos', value: 20, color: '#f59e0b' },
    { name: 'Deportivas', value: 15, color: '#10b981' },
    { name: 'Otros', value: 5, color: '#6b7280' },
  ];

  const produccionSemanalData = [
    { dia: 'Lun', corte: 120, confeccion: 95, estampado: 80, finalizado: 70 },
    { dia: 'Mar', corte: 135, confeccion: 110, estampado: 95, finalizado: 85 },
    { dia: 'Mié', corte: 145, confeccion: 125, estampado: 105, finalizado: 90 },
    { dia: 'Jue', corte: 150, confeccion: 135, estampado: 115, finalizado: 100 },
    { dia: 'Vie', corte: 160, confeccion: 145, estampado: 125, finalizado: 110 },
    { dia: 'Sáb', corte: 95, confeccion: 80, estampado: 70, finalizado: 65 },
    { dia: 'Dom', corte: 0, confeccion: 0, estampado: 0, finalizado: 0 },
  ];

  const ingresosVsGastosData = [
    { mes: 'Ene', ingresos: 4500000, gastos: 3200000 },
    { mes: 'Feb', ingresos: 5200000, gastos: 3400000 },
    { mes: 'Mar', ingresos: 4800000, gastos: 3300000 },
    { mes: 'Abr', ingresos: 6100000, gastos: 3800000 },
    { mes: 'May', ingresos: 5500000, gastos: 3600000 },
    { mes: 'Jun', ingresos: 6700000, gastos: 4000000 },
  ];

  const topProductosData = [
    { producto: 'Camiseta Básica Blanca', unidades: 245, ingresos: 3675000 },
    { producto: 'Camiseta Premium Negro', unidades: 180, ingresos: 3600000 },
    { producto: 'Polo Deportivo Azul', unidades: 150, ingresos: 3000000 },
    { producto: 'Camiseta Estampada', unidades: 135, ingresos: 2700000 },
    { producto: 'Camiseta Cuello V', unidades: 120, ingresos: 2400000 },
  ];

  const ultimosPedidos = [
    { id: 'PED-001', cliente: 'Juan Pérez', monto: 15000, estado: 'En proceso', fecha: '2024-12-10' },
    { id: 'PED-002', cliente: 'María González', monto: 23000, estado: 'Completado', fecha: '2024-12-10' },
    { id: 'PED-003', cliente: 'Carlos López', monto: 18500, estado: 'Pendiente', fecha: '2024-12-09' },
    { id: 'PED-004', cliente: 'Ana Martínez', monto: 31000, estado: 'En proceso', fecha: '2024-12-09' },
    { id: 'PED-005', cliente: 'Pedro Rodríguez', monto: 12000, estado: 'Completado', fecha: '2024-12-08' },
  ];

  const empleadosActivos = [
    { nombre: 'Luis García', rol: 'Asesor de Ventas', ventas: 15 },
    { nombre: 'Carmen Silva', rol: 'Asesor de Ventas', ventas: 12 },
    { nombre: 'Roberto Díaz', rol: 'Supervisor', ventas: 8 },
    { nombre: 'Lucía Morales', rol: 'Asesor de Ventas', ventas: 18 },
  ];

  const alertas = [
    { tipo: 'stock', mensaje: 'Tela de algodón blanca - Stock bajo (15 unidades)', prioridad: 'alta' },
    { tipo: 'devolucion', mensaje: '3 devoluciones pendientes de revisión', prioridad: 'media' },
    { tipo: 'produccion', mensaje: 'Taller "Confecciones El Roble" - Retraso en entrega', prioridad: 'alta' },
    { tipo: 'pago', mensaje: '5 pagos pendientes por confirmar', prioridad: 'media' },
  ];

  const getEstadoBadge = (estado: string) => {
    switch (estado.toLowerCase()) {
      case 'completado':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completado</Badge>;
      case 'en proceso':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">En proceso</Badge>;
      case 'pendiente':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pendiente</Badge>;
      default:
        return <Badge>{estado}</Badge>;
    }
  };

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case 'alta':
        return 'border-l-4 border-l-red-500 bg-red-50';
      case 'media':
        return 'border-l-4 border-l-yellow-500 bg-yellow-50';
      default:
        return 'border-l-4 border-l-blue-500 bg-blue-50';
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Panel de Administración – Surti Camisetas</h1>
          <p className="text-gray-600 mt-1">Resumen general del sistema</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            Nueva acción
          </Button>
          <Button className="bg-gray-900 hover:bg-gray-800">
            Exportar Datos
          </Button>
        </div>
      </div>

      {/* Cards superiores - Métricas clave */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">248</p>
              <p className="text-sm text-gray-600">Total usuarios</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
              <UserCheck className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">15</p>
              <p className="text-sm text-gray-600">Empleados / asesores</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
              <Boxes className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">Total insumos</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Package2 className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">89</p>
              <p className="text-sm text-gray-600">Productos terminados</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-pink-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">$67,000</p>
              <p className="text-sm text-gray-600">Ventas del mes</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">142</p>
              <p className="text-sm text-gray-600">Pedidos procesados</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Contenido principal - Gráficos, tablas y alertas */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Gráfico de ventas */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Ventas del Mes</h3>
              <p className="text-sm text-gray-600 mt-1">Evolución mensual de ventas</p>
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={ventasMesData}>
              <CartesianGrid key="grid-ventas" strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis key="xaxis-ventas" dataKey="name" stroke="#888" />
              <YAxis key="yaxis-ventas" stroke="#888" />
              <Tooltip key="tooltip-ventas" />
              <Line key="line-ventas" type="monotone" dataKey="ventas" stroke="#0D0D0D" strokeWidth={2} />
              <Line key="line-meta" type="monotone" dataKey="meta" stroke="#FF0000" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Alertas del sistema */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Alertas del Sistema</h3>
              <p className="text-sm text-gray-600 mt-1">Notificaciones importantes</p>
            </div>
            <AlertTriangle className="h-5 w-5 text-orange-600" />
          </div>
          <div className="space-y-3">
            {alertas.map((alerta, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${getPrioridadColor(alerta.prioridad)}`}
              >
                <p className="text-sm font-medium text-gray-900">{alerta.mensaje}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Últimos pedidos y empleados activos */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Últimos pedidos */}
        <Card className="lg:col-span-2 p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Últimos Pedidos</h3>
              <p className="text-sm text-gray-600 mt-1">Pedidos recientes del sistema</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => onNavigate('gestion-pedidos')}>
              Ver todos
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Cliente</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Monto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Estado</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ultimosPedidos.map((pedido) => (
                  <tr key={pedido.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{pedido.id}</td>
                    <td className="py-3 px-4 text-sm text-gray-700">{pedido.cliente}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 font-medium">${pedido.monto.toLocaleString()}</td>
                    <td className="py-3 px-4">{getEstadoBadge(pedido.estado)}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{pedido.fecha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Empleados activos */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Empleados Activos</h3>
              <p className="text-sm text-gray-600 mt-1">Top asesores del mes</p>
            </div>
          </div>
          <div className="space-y-4">
            {empleadosActivos.map((empleado, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="h-10 w-10 rounded-full bg-gray-900 flex items-center justify-center text-white font-medium">
                  {empleado.nombre.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{empleado.nombre}</p>
                  <p className="text-xs text-gray-600">{empleado.rol}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{empleado.ventas}</p>
                  <p className="text-xs text-gray-600">ventas</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Gráficos adicionales */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Gráfico de ventas por categoría */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Ventas por Categoría</h3>
              <p className="text-sm text-gray-600 mt-1">Distribución de ventas por tipo de producto</p>
            </div>
            <Pie className="h-5 w-5 text-blue-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                key="pie-categorias"
                data={ventasPorCategoriaData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {ventasPorCategoriaData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip key="tooltip-pie" />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Gráfico de producción semanal */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Producción Semanal</h3>
              <p className="text-sm text-gray-600 mt-1">Avance de producción por día</p>
            </div>
            <Factory className="h-5 w-5 text-orange-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={produccionSemanalData}>
              <CartesianGrid key="grid-produccion" strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis key="xaxis-produccion" dataKey="dia" stroke="#888" />
              <YAxis key="yaxis-produccion" stroke="#888" />
              <Tooltip key="tooltip-produccion" />
              <Legend key="legend-produccion" />
              <Bar key="bar-corte" dataKey="corte" fill="#8884d8" />
              <Bar key="bar-confeccion" dataKey="confeccion" fill="#82ca9d" />
              <Bar key="bar-estampado" dataKey="estampado" fill="#ffc658" />
              <Bar key="bar-finalizado" dataKey="finalizado" fill="#ff8c00" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Gráficos adicionales */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Gráfico de ingresos vs gastos */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Ingresos vs Gastos</h3>
              <p className="text-sm text-gray-600 mt-1">Comparación mensual de ingresos y gastos</p>
            </div>
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={ingresosVsGastosData}>
              <CartesianGrid key="grid-ingresos" strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis key="xaxis-ingresos" dataKey="mes" stroke="#888" />
              <YAxis key="yaxis-ingresos" stroke="#888" />
              <Tooltip key="tooltip-ingresos" />
              <Legend key="legend-ingresos" />
              <Area key="area-ingresos" type="monotone" dataKey="ingresos" stroke="#8884d8" fill="#8884d8" />
              <Area key="area-gastos" type="monotone" dataKey="gastos" stroke="#82ca9d" fill="#82ca9d" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Gráfico de top productos */}
        <Card className="p-6 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Top Productos</h3>
              <p className="text-sm text-gray-600 mt-1">Productos más vendidos y sus ingresos</p>
            </div>
            <Star className="h-5 w-5 text-yellow-600" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topProductosData}>
              <CartesianGrid key="grid-productos" strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis key="xaxis-productos" dataKey="producto" stroke="#888" />
              <YAxis key="yaxis-productos" stroke="#888" />
              <Tooltip key="tooltip-productos" />
              <Legend key="legend-productos" />
              <Bar key="bar-unidades" dataKey="unidades" fill="#8884d8" />
              <Bar key="bar-ingresos" dataKey="ingresos" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
