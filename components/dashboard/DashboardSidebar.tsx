import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Factory,
  Box,
  Layers,
  ShoppingBag,
  Scissors,
  Users,
  Truck,
  RotateCcw,
  UserCog,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shirt,
} from 'lucide-react';
import { Button } from '../../app/components/ui/button';
import { cn } from '../../app/components/ui/utils';
import { Badge } from '../../app/components/ui/badge';

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
  badgeVariant?: 'default' | 'destructive' | 'warning';
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'ventas', label: 'Ventas', icon: ShoppingCart, badge: 12 },
  { id: 'pedidos', label: 'Pedidos', icon: Package, badge: 8, badgeVariant: 'warning' },
  { id: 'produccion', label: 'Producción', icon: Factory, badge: 5 },
  { id: 'productos', label: 'Productos', icon: Shirt },
  { id: 'inventario', label: 'Inventario', icon: Box, badge: 3, badgeVariant: 'destructive' },
  { id: 'insumos', label: 'Insumos', icon: Layers },
  { id: 'compras', label: 'Compras', icon: ShoppingBag },
  { id: 'talleres', label: 'Talleres', icon: Scissors },
  { id: 'clientes', label: 'Clientes', icon: Users },
  { id: 'domicilios', label: 'Domicilios', icon: Truck, badge: 4 },
  { id: 'devoluciones', label: 'Devoluciones', icon: RotateCcw, badge: 2 },
  { id: 'usuarios', label: 'Usuarios', icon: UserCog },
  { id: 'reportes', label: 'Reportes', icon: BarChart3 },
  { id: 'configuracion', label: 'Configuración', icon: Settings },
];

export function DashboardSidebar({ collapsed, onCollapse, activeSection, onSectionChange }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-gradient-to-b from-gray-950 to-gray-900 border-r border-gray-800 z-40 flex flex-col"
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-3"
            >
              <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-lg">
                <Shirt className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-white text-lg">SurtiCamisetas</h1>
                <p className="text-xs text-gray-400">ERP System</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCollapse(!collapsed)}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 scrollbar-thin scrollbar-thumb-gray-700">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  'w-full justify-start relative transition-all duration-200',
                  collapsed ? 'px-2' : 'px-3',
                  isActive
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                <Icon className={cn('h-5 w-5', collapsed ? 'mr-0' : 'mr-3')} />

                <AnimatePresence mode="wait">
                  {!collapsed && (
                    <motion.div
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="flex items-center justify-between flex-1"
                    >
                      <span className="text-sm font-medium">{item.label}</span>
                      
                      {item.badge && (
                        <Badge
                          variant={item.badgeVariant === 'destructive' ? 'destructive' : 'default'}
                          className={cn(
                            'ml-auto text-xs',
                            item.badgeVariant === 'warning' && 'bg-yellow-500 text-black',
                            !item.badgeVariant && 'bg-blue-500'
                          )}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Collapsed Badge */}
                {collapsed && item.badge && (
                  <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{item.badge}</span>
                  </div>
                )}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg"
            >
              <div className="h-10 w-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Admin</p>
                <p className="text-xs text-gray-400">Administrador</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <div className="h-10 w-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AD</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
