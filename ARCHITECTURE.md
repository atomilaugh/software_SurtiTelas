# Clean Architecture Structure for Surtitelas ERP

## Directory Structure

```
src/
├── app/                          # Main application layer
│   ├── App.tsx                   # Application entry point
│   ├── main.tsx                  # React DOM render entry
│   │
│   ├── core/                     # Core domain layer
│   │   └── index.ts              # Core exports
│   │
│   ├── shared/                   # Shared resources
│   │   ├── ui/                   # UI primitives (design system)
│   │   │   ├── index.ts          
│   │   │   └── utils.ts          
│   │   ├── types/                # Shared types
│   │   └── api/                  # API layer
│   │
│   ├── features/                 # Feature modules
│   │   ├── admin/                # Admin dashboard module
│   │   ├── asesor/               # Asesor module
│   │   ├── domiciliario/         # Domiciliario module
│   │   ├── cliente/              # Cliente module
│   │   └── landing/              # Landing page module
│   │
│   ├── components/               # UI Components (presentation)
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── admin/                
│   │   ├── asesor/               
│   │   ├── domiciliario/        
│   │   └── cliente-role/        
│   │
│   ├── pages/                    # Page components
│   ├── contexts/                 # React contexts
│   ├── config/                   # App configuration
│   ├── types/                    # Domain types
│   └── data/                     # Mock data
│
├── types/                        # Global types
│   └── dashboard.ts              # Dashboard-specific types
│
└── components/                   # Root components (legacy)
    └── dashboard/                # Dashboard components
```

## Import Conventions

### Correct Import Paths

- **UI Components**: `../../app/components/ui/button`
- **Types**: `../../types/dashboard`
- **Features**: `../../app/features/admin/Module`
- **Shared**: `../../app/shared/ui/utils`

### Fixed Issues

1. **Broken imports in `components/dashboard/*.tsx`**: Updated to use correct paths
2. **Versioned package imports**: Removed version suffixes from import statements
3. **Duplicate AdminDashboard**: Both files kept for backward compatibility

## Clean Architecture Layers

### Core Layer (`src/app/core/`)
- Domain entities and business logic
- Use cases and repositories interfaces

### Shared Layer (`src/app/shared/`)
- Shared UI components and utilities
- Common types and helpers

### Features Layer (`src/app/features/`)
- Feature-specific modules organized by role
- Each feature contains: components, hooks, and use cases

### Components Layer (`src/app/components/`)
- Presentation components
- UI primitives and composite components