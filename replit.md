# Dashboard de Consultoría Estratégica

## Overview

This is a professional, responsive web application featuring a comprehensive consulting dashboard designed for specialist performance analysis. The application provides detailed insights into business metrics including revenue analysis, specialist comparison, case management, and prospect quality tracking. Built specifically for Spanish consulting firms, it presents January-August 2025 data with Power BI-inspired design aesthetics. The application follows modern full-stack architecture with real-time data integration and professional presentation standards.

## Recent Changes (August 2025)

- **Professional Data Integration**: Implemented comprehensive data structure for Spanish consulting specialists with realistic metrics including revenue, cases, attendance rates, prospect quality, and client satisfaction scores
- **Specialist Comparison Module**: Created detailed comparison table with performance rankings, trend analysis, and monthly evolution tracking
- **Enhanced UI/UX**: Upgraded to Power BI-inspired design with professional color scheme, gradients, and interactive elements
- **Real-time Data API**: Developed backend APIs for dashboard summary and specialist comparison with automatic data generation
- **Advanced Filtering**: Implemented sophisticated filter controls with specialist selection, period analysis, and prospect quality thresholds
- **Professional Header**: Enhanced header with company branding, system status indicators, and executive user profile

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Design**: Modular component architecture with reusable UI components following atomic design principles

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript for consistent type safety across the entire stack
- **Development**: Hot module replacement and development middleware integration with Vite
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development, designed to be easily replaceable with persistent storage solutions

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Schema Management**: Centralized schema definitions in TypeScript with Zod validation
- **Development Storage**: In-memory storage implementation for rapid prototyping
- **Migration Support**: Drizzle Kit for database schema migrations and management
- **Connection**: Neon Database serverless PostgreSQL integration ready for production

### Authentication and Authorization
- **Session Management**: Express session handling with PostgreSQL session store integration
- **User Schema**: Basic user authentication schema with username/password authentication
- **Validation**: Zod schemas for input validation and type safety

### External Dependencies
- **Database**: Neon Database serverless PostgreSQL for production data storage
- **UI Components**: Radix UI primitives for accessible, unstyled component foundations
- **Validation**: Zod for runtime type checking and schema validation
- **Form Handling**: React Hook Form with resolver integration for form state management
- **Date Utilities**: date-fns for date manipulation and formatting
- **Icons**: Lucide React for consistent iconography
- **Charts**: Ready for chart library integration (placeholders currently implemented)
- **Development Tools**: ESBuild for fast bundling and TypeScript compilation

The application is structured as a monorepo with shared schemas and types, enabling type-safe communication between frontend and backend. The dashboard displays business metrics through interactive cards and chart placeholders, with filtering capabilities and responsive design for mobile and desktop use.