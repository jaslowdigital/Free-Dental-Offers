# FreeDentalOffers.com

## Overview

FreeDentalOffers.com is a full-stack web application that helps users discover and claim legitimate free dental offers from verified providers. The platform aggregates free dental products, services, and insurance offers with comprehensive filtering, search functionality, and detailed offer information. Built with modern web technologies, it provides a trusted marketplace connecting users with dental care opportunities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type-safe component development
- **Routing**: Wouter for lightweight client-side routing with pages for home, products, services, insurance, and offer details
- **State Management**: TanStack Query (React Query) for server state management and API data caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom dental-themed color variables and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for type safety across the entire stack
- **API Design**: REST endpoints for offers with filtering capabilities (category, featured status, search, location)
- **Data Layer**: In-memory storage with seeded sample data, designed for easy database integration
- **Development**: Hot reloading with Vite middleware integration for seamless development experience

### Data Storage Solutions
- **Current**: In-memory storage with typed interfaces for rapid prototyping and development
- **Schema**: Drizzle ORM with PostgreSQL schema definitions ready for production database
- **Structure**: Offers table with comprehensive fields including ratings, categories, provider info, terms, and eligibility

### Authentication and Authorization
- **Current State**: No authentication implemented (public offers marketplace)
- **Prepared Infrastructure**: Express session handling ready for future user accounts and personalization

### API Structure
- `GET /api/offers` - Retrieve offers with optional filters (category, featured, search, location)
- `GET /api/offers/:id` - Get detailed information for a specific offer
- `GET /api/offers/featured` - Retrieve featured offers for homepage display
- Type-safe request/response handling with Zod schema validation

### UI/UX Design Patterns
- **Component Architecture**: Reusable components for offer cards, search bars, category tabs, and page layouts
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **User Experience**: Trust indicators, clear CTAs, comprehensive filtering, and intuitive navigation
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

### Development Workflow
- **Monorepo Structure**: Shared schema and types between frontend and backend
- **Hot Reloading**: Development server with Vite middleware for instant updates
- **Type Safety**: End-to-end TypeScript with shared interfaces and validation schemas
- **Build Process**: Separate client and server builds with optimized production outputs

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and API caching
- **wouter**: Lightweight React routing library
- **drizzle-orm**: Type-safe database ORM with PostgreSQL dialect
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

### UI and Styling
- **@radix-ui/***: Comprehensive accessible UI primitive components
- **tailwindcss**: Utility-first CSS framework with custom dental theme
- **class-variance-authority**: Type-safe CSS class variant management
- **clsx**: Conditional CSS class name utility

### Database and Infrastructure
- **@neondatabase/serverless**: PostgreSQL database driver (configured but not currently used)
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **zod**: Runtime type validation and schema definition

### Development Tools
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development enhancements