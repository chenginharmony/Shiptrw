# Overview

This is a full-stack shipping and logistics management system built for LBC Express. The application manages package orders, tracking, delivery personnel assignments, and provides comprehensive reporting functionality. It features a modern web interface for managing the complete shipping workflow from order creation to delivery confirmation.

The system supports multiple service types (express, standard, cargo, international), various payment methods (cash, COD, card), and real-time package tracking with detailed event logging. It includes role-based functionality for managing orders, assigning delivery personnel, and generating performance reports.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing with simple path-based navigation
- **State Management**: TanStack React Query for server state management, caching, and synchronization
- **UI Framework**: Radix UI components with shadcn/ui design system for consistent, accessible interfaces
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: tsx for TypeScript execution in development mode
- **Production**: esbuild for fast, optimized server-side bundling

## Database Architecture
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL (configured for Neon Database serverless)
- **Schema**: Centralized schema definitions in shared directory for type consistency
- **Migrations**: Drizzle Kit for database schema migrations and version control

## API Design
- **Architecture**: RESTful API with conventional HTTP methods and status codes
- **Validation**: Zod schemas for runtime type validation and data integrity
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Request/response logging with execution time tracking for API monitoring

## Key Business Entities
- **Orders**: Complete shipping records with sender/receiver details, package information, and pricing
- **Tracking Events**: Timestamped status updates with location and description details
- **Delivery Personnel**: Staff management for order assignments and workload distribution
- **Users**: Authentication and authorization for system access control

## Development Workflow
- **Monorepo Structure**: Shared types and schemas between frontend and backend
- **Type Safety**: End-to-end TypeScript with shared interfaces and validation schemas
- **Development Server**: Vite integration with Express for seamless full-stack development
- **Hot Reload**: Real-time updates during development with Vite HMR

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Connection Management**: @neondatabase/serverless for optimized database connections

## UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Embla Carousel**: Touch-friendly carousel component for mobile interfaces
- **Lucide React**: Consistent icon library with extensive symbol coverage

## Development Tools
- **Replit Integration**: Development environment plugins for enhanced coding experience
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer for cross-browser compatibility

## Form Management
- **React Hook Form**: Performant form handling with minimal re-renders
- **Hookform Resolvers**: Integration layer for Zod validation with form controls

## Data Handling
- **Date-fns**: Lightweight date manipulation and formatting utilities
- **Class Variance Authority**: Type-safe CSS class composition for component variants

## Session Management
- **Connect PG Simple**: PostgreSQL-based session storage for user authentication persistence