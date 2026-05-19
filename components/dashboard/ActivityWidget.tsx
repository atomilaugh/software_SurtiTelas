import { Card } from '../../app/components/ui/card';
import { Badge } from '../../app/components/ui/badge';
import { ShoppingCart, Factory, Truck, DollarSign, AlertCircle } from 'lucide-react';
import { ActivityItem } from '../../types/dashboard';

interface ActivityWidgetProps {
  activities: ActivityItem[];
}

const activityIcons = {
  sale: ShoppingCart,
  production: Factory,
  delivery: Truck,
  payment: DollarSign,
  alert: AlertCircle,
};

const activityColors = {
  sale: 'bg-green-100 text-green-700',
  production: 'bg-blue-100 text-blue-700',
  delivery: 'bg-purple-100 text-purple-700',
  payment: 'bg-yellow-100 text-yellow-700',
  alert: 'bg-red-100 text-red-700',
};

export function ActivityWidget({ activities }: ActivityWidgetProps) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Actividad Reciente</h3>
        <p className="text-sm text-gray-500">Últimas acciones en el sistema</p>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colorClass = activityColors[activity.type];

          return (
            <div key={activity.id} className="flex gap-3">
              {/* Icon */}
              <div className={`flex-shrink-0 h-10 w-10 rounded-lg flex items-center justify-center ${colorClass}`}>
                <Icon className="h-5 w-5" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-400">{activity.timestamp}</span>
                  {activity.user && (
                    <>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-600">{activity.user}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium w-full text-center">
          Ver toda la actividad →
        </button>
      </div>
    </Card>
  );
}
