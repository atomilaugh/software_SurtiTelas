Actúa como un Senior Frontend Architect y Senior UI Engineer especializado en ERP SaaS Enterprise.

Tu tarea es diseñar y desarrollar el Dashboard del Administrador para un ERP textil llamado “SurtiCamisetas”, utilizando la arquitectura y stack ya existentes del proyecto.

━━━━━━━━━━━━━━━━━━━
⚙ CONTEXTO DEL PROYECTO
━━━━━━━━━━━━━━━━━━━

El sistema es un ERP para gestión de:

- Ventas
- Pedidos
- Producción
- Inventario
- Insumos
- Compras
- Talleres externos
- Domicilios
- Devoluciones
- Usuarios y roles

La empresa trabaja con:

- Producción tercerizada
- Talleres de corte
- Talleres de confección
- Estampado/bordado
- Domicilios locales
- Envíos nacionales

El dashboard debe funcionar como centro de control operativo y gerencial.

━━━━━━━━━━━━━━━━━━━
🧠 STACK DEL PROYECTO
━━━━━━━━━━━━━━━━━━━

Frontend:
- React
- TypeScript
- Vite

Arquitectura:
- Clean Architecture ya implementada

UI:
- Tailwind CSS v4
- Shadcn/ui
- Lucide React
- Recharts
- Framer Motion

Estado:
- Zustand / Context API

Data fetching:
- React Query

━━━━━━━━━━━━━━━━━━━
🚨 IMPORTANTE
━━━━━━━━━━━━━━━━━━━

NO crear una arquitectura nueva.

Debes respetar la arquitectura actual del proyecto y construir únicamente el módulo/dashboard administrador sobre la estructura existente.

El código debe ser:
- modular
- escalable
- limpio
- reusable
- enterprise-level
- responsive
- tipado estrictamente con TypeScript

NO generar código monolítico.

━━━━━━━━━━━━━━━━━━━
🎯 OBJETIVO PRINCIPAL
━━━━━━━━━━━━━━━━━━━

Crear un Dashboard Administrador tipo SaaS/ERP moderno que permita visualizar:

- métricas del negocio
- estado operativo
- producción
- ventas
- stock
- pedidos
- alertas críticas
- actividad reciente

Inspiración visual:
- Linear
- Stripe Dashboard
- Vercel
- Notion Analytics
- ERP modernos enterprise

NO estilo Bootstrap antiguo.

━━━━━━━━━━━━━━━━━━━
📁 ESTRUCTURA ESPERADA
━━━━━━━━━━━━━━━━━━━

Genera componentes y organización siguiendo buenas prácticas:

dashboard/
 ├── components/
 ├── widgets/
 ├── charts/
 ├── tables/
 ├── sections/
 ├── hooks/
 ├── services/
 ├── types/
 ├── pages/
 └── layout/

━━━━━━━━━━━━━━━━━━━
🧩 FUNCIONALIDADES DEL DASHBOARD
━━━━━━━━━━━━━━━━━━━

# 1. HEADER SUPERIOR

Debe incluir:
- saludo dinámico
- buscador global
- notificaciones
- perfil usuario
- breadcrumbs
- acciones rápidas

━━━━━━━━━━━━━━━━━━━
# 2. SIDEBAR ENTERPRISE
━━━━━━━━━━━━━━━━━━━

Diseñar un sidebar moderno con navegación para:

- Dashboard
- Ventas
- Pedidos
- Producción
- Productos
- Inventario
- Insumos
- Compras
- Talleres
- Clientes
- Domicilios
- Devoluciones
- Usuarios
- Reportes
- Configuración

Debe:
- ser colapsable
- responsive
- elegante
- oscuro/profesional
- animado suavemente

━━━━━━━━━━━━━━━━━━━
# 3. KPIs PRINCIPALES
━━━━━━━━━━━━━━━━━━━

Crear cards premium para:

- Ventas del día
- Ventas mensuales
- Pedidos activos
- Pedidos pendientes
- Producciones activas
- Stock crítico
- Clientes activos
- Entregas del día
- Abonos pendientes

Cada card debe incluir:
- icono
- tendencia %
- comparación
- microestadística
- animaciones suaves

━━━━━━━━━━━━━━━━━━━
# 4. GRÁFICOS ANALÍTICOS
━━━━━━━━━━━━━━━━━━━

Crear gráficos modernos con Recharts:

- ventas por mes
- pedidos por estado
- productos más vendidos
- producción por taller
- ingresos vs egresos
- crecimiento semanal

Usar:
- gradients
- tooltips modernos
- responsive containers
- diseño limpio

━━━━━━━━━━━━━━━━━━━
# 5. TABLAS OPERATIVAS
━━━━━━━━━━━━━━━━━━━

Crear tablas enterprise para:

## Pedidos recientes
Columnas:
- cliente
- referencia
- estado
- pago
- fecha
- entrega

## Producción activa
Columnas:
- taller
- proceso
- cantidad
- estado
- fecha entrega

## Alertas críticas
- stock bajo
- pagos pendientes
- devoluciones nuevas
- pedidos retrasados

Usar:
- TanStack Table
- paginación
- filtros
- badges
- sorting
- skeleton loaders

━━━━━━━━━━━━━━━━━━━
# 6. WIDGETS INTELIGENTES
━━━━━━━━━━━━━━━━━━━

Crear widgets para:

- actividad reciente
- top productos
- top clientes
- estado de talleres
- flujo de domicilios
- resumen financiero

━━━━━━━━━━━━━━━━━━━
# 7. EXPERIENCIA VISUAL
━━━━━━━━━━━━━━━━━━━

El diseño debe ser:

- minimalista
- premium
- enterprise
- limpio
- espacioso
- profesional

Usar:
- sombras suaves
- bordes modernos
- glassmorphism sutil
- gradientes elegantes
- spacing consistente
- dark mode ready

━━━━━━━━━━━━━━━━━━━
# 8. TYPESCRIPT
━━━━━━━━━━━━━━━━━━━

Crear interfaces estrictas para:

- DashboardMetrics
- SalesMetrics
- ProductionMetrics
- OrderSummary
- InventoryAlert
- FinancialSummary
- DeliveryMetrics
- TopProduct
- ActivityItem

NO usar any.

━━━━━━━━━━━━━━━━━━━
# 9. PERFORMANCE
━━━━━━━━━━━━━━━━━━━

Implementar:
- lazy loading
- memoization
- skeletons
- suspense
- separación por widgets
- carga optimizada

━━━━━━━━━━━━━━━━━━━
# 10. OUTPUT ESPERADO
━━━━━━━━━━━━━━━━━━━

Genera:

1. Arquitectura del dashboard
2. Layout principal
3. Componentes base
4. Sidebar enterprise
5. Header premium
6. Cards KPI
7. Gráficos
8. Tablas
9. Widgets
10. Types/interfaces
11. Hooks necesarios
12. Ejemplo visual de composición
13. Código TSX limpio y moderno
14. Estilos Tailwind modernos
15. Organización escalable

━━━━━━━━━━━━━━━━━━━
⚠ REGLAS IMPORTANTES
━━━━━━━━━━━━━━━━━━━

- NO usar código viejo estilo admin template
- NO usar Bootstrap
- NO usar CSS desorganizado
- NO usar componentes gigantes
- NO romper Clean Architecture
- NO mezclar lógica con UI
- NO usar any
- NO crear componentes monolíticos

Todo debe verse como un ERP SaaS profesional moderno.
