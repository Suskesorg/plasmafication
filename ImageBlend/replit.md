# Photo Editor Application

## Overview

This is a modern web-based photo editing application built with React and Express. The application allows users to upload photos and apply various overlays including frames, text, shapes, and decorative elements. It features a clean, intuitive interface with real-time canvas manipulation and export capabilities in multiple formats.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Canvas Manipulation**: HTML5 Canvas API for real-time image editing and overlay rendering
- **State Management**: React hooks for local state, TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript throughout the stack for consistency and type safety
- **Development**: TSX for running TypeScript files in development
- **Production**: esbuild for bundling server code into optimized JavaScript

### Canvas System
- **Core Engine**: Custom canvas utilities for image rendering and overlay composition
- **Overlay Types**: Modular system supporting frames, text, shapes, and decorative elements
- **Real-time Manipulation**: Interactive drag-and-drop positioning with live preview
- **Export Engine**: Multi-format export (PNG, JPEG, WebP) with quality controls

### Component Architecture
- **Upload System**: Drag-and-drop file upload with validation and preview
- **Overlay Gallery**: Categorized overlay browser with preview thumbnails
- **Canvas Controls**: Property sliders for position, scale, and rotation adjustments
- **Export Controls**: Format selection and quality settings for final output

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Cloud Provider**: Neon Database for managed PostgreSQL hosting
- **Schema**: User management system with authentication capabilities
- **In-Memory Fallback**: Memory storage implementation for development and testing

## External Dependencies

### Core Technologies
- **Database**: Neon PostgreSQL with Drizzle ORM for data persistence
- **UI Framework**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS for utility-first styling approach
- **Image Processing**: Native HTML5 Canvas API for client-side image manipulation

### Development Tools
- **Build System**: Vite with React plugin for fast development experience
- **TypeScript**: Full-stack type safety with shared types between client and server
- **Replit Integration**: Specialized plugins for Replit development environment

### Authentication & Session Management
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **User Management**: Drizzle-based user schema with username/password authentication

### Utility Libraries
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Date Manipulation**: date-fns for date formatting and manipulation
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Icons**: Lucide React for consistent iconography

The application is designed as a self-contained photo editing tool with minimal external service dependencies, focusing on client-side processing for responsive user experience while maintaining server-side user management capabilities.