import { Card } from '../../app/components/ui/card';
import { Badge } from '../../app/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { TopProduct } from '../../types/dashboard';

interface TopProductsWidgetProps {
  products: TopProduct[];
}

export function TopProductsWidget({ products }: TopProductsWidgetProps) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Top Productos</h3>
        <p className="text-sm text-gray-500">Productos más vendidos este mes</p>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {/* Ranking */}
            <div className="flex-shrink-0">
              <div
                className={`h-10 w-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                  index === 0
                    ? 'bg-yellow-100 text-yellow-700'
                    : index === 1
                    ? 'bg-gray-100 text-gray-700'
                    : index === 2
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-blue-50 text-blue-700'
                }`}
              >
                #{index + 1}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-gray-900 truncate">{product.name}</p>
              <p className="text-xs text-gray-500">{product.category}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-600">{product.unitsSold} unidades</span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs font-medium text-gray-900">
                  ${product.revenue.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Trend */}
            <div className="flex-shrink-0">
              <Badge
                className={
                  product.trend >= 0
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }
              >
                {product.trend >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {Math.abs(product.trend)}%
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
