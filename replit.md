# Overview

RainScape is a community-driven platform for real-time waterlogging monitoring and reporting in Indian cities. The application enables users to report waterlogged locations through a simple interface, view real-time maps with waterlogging data, access weather information, and get emergency assistance. The platform combines user-generated reports with weather API data and GIS information to create a comprehensive waterlogging monitoring system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React with TypeScript, implementing a modern component-based architecture:

- **Framework**: React 18 with TypeScript for type safety
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS for utility-first styling with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

The application features a responsive design with components for interactive maps, report forms, emergency contacts, and an AI chatbot interface.

## Backend Architecture

The backend follows a REST API pattern built with Express.js:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for HTTP server and API endpoints
- **Data Storage**: In-memory storage implementation with interface for easy database swapping
- **API Design**: RESTful endpoints for waterlogging reports, weather data, emergency contacts, and chat functionality
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple

The server implements proper error handling, request logging, and development middleware for hot reloading.

## Data Storage Solutions

The application uses a layered data approach:

- **Database**: PostgreSQL with PostGIS for geospatial data capabilities
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Shared TypeScript schemas using Zod for validation
- **Storage Interface**: Abstracted storage layer allowing for multiple implementations (currently in-memory with database preparation)

Key data models include users, waterlogging reports with geolocation, weather data, emergency contacts, and chat messages.

## Authentication and Authorization

The current implementation uses a basic session-based approach:

- **Session Storage**: PostgreSQL-backed sessions
- **User Management**: Basic user schema with username/password authentication
- **Authorization**: Prepared but not fully implemented user-based access control

## External Dependencies

### Third-Party Services

- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **Weather APIs**: Integration prepared for real-time weather data
- **Maps Integration**: Foundation for interactive mapping functionality

### UI and Component Libraries

- **@radix-ui/***: Comprehensive set of accessible UI primitives for dialogs, dropdowns, forms, and navigation
- **@tanstack/react-query**: Server state management and data fetching
- **shadcn/ui**: Modern component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development and Build Tools

- **Vite**: Fast build tool with development server
- **TypeScript**: Type safety across the entire application
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Fast JavaScript bundler for production builds

### Geospatial and Data Processing

- **PostGIS**: PostgreSQL extension for geospatial data (via database configuration)
- **Drizzle-Zod**: Schema validation integration
- **Date-fns**: Date manipulation and formatting

The architecture is designed to be scalable and maintainable, with clear separation of concerns between frontend and backend, and a flexible data layer that can accommodate future requirements for real-time updates and advanced geospatial analysis.