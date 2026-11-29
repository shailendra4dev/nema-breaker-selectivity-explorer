# NEMA Breaker Selectivity Explorer

---

## Application Architecture

The NEMA Breaker Selectivity Explorer follows a layered, cloud-ready architecture that separates the React frontend, backend APIs, persistence and caching, infrastructure, CI/CD, and observability concerns.

![NEMA Breaker Selectivity Explorer Architecture](./docs/architecture.png)

### Architecture Overview

1. **Users** access the NEMA Breaker Selectivity Explorer through the React web application over HTTPS.

2. **Frontend** is built using React 19 and TypeScript with Vite, Redux Toolkit, TanStack Query, React Router, React Hook Form, Zod, and Material UI.

3. **Amazon S3 and CloudFront** host and distribute Content Delivery Network (CDN).

4. **Backend** runs as a Node.js and ExpressJS application and exposes both REST and GraphQL APIs.

5. **REST API** provides conventional CRUD operations, while **GraphQL with Apollo Server** provides flexible query-based data access.

6. **Prisma ORM** provides type-safe persistence and database access between the backend services and PostgreSQL.

7. **Amazon RDS for PostgreSQL** provides the managed relational database used for persistent application data.

8. **Amazon ElastiCache for Redis** provides managed caching for frequently accessed data and operations where caching can reduce database load.

9. **AWS ECS Fargate** runs the containerized backend without requiring direct management of EC2 servers.

10. **GitHub Actions** provides the CI/CD pipeline for build, test, lint, Docker image creation, and application deployment.

11. **Terraform** manages AWS infrastructure as code, allowing infrastructure changes to be version controlled and reproduced across environments.

12. **Pino, OpenTelemetry, CloudWatch, and error tracking** provide application logging, tracing, metrics, monitoring, alarms, and production error visibility.

## Technology Stack and Usage

This application uses a modern full-stack architecture designed to demonstrate enterprise development practices while keeping the NEMA Breaker Selectivity Explorer modular, maintainable, scalable, and production-ready.

### Frontend

- **React 19 + TypeScript** – React 19 is used to build reusable UI components and application screens, while TypeScript provides static typing for entities such as Breaker Families, Breakers, Selectivity Records, and Explorer data.
- **Vite** – Vite provides the frontend development server and production build pipeline with fast startup, Hot Module Replacement (HMR), and optimized application bundles.
- **Redux Toolkit** – Redux Toolkit manages application-level client state, such as Selectivity Explorer selections and recent lookup history that needs to be shared across components.
- **TanStack Query** – TanStack Query manages server state by fetching, caching, refreshing, and synchronizing data retrieved from backend APIs.
- **React Router** – React Router provides client-side navigation between application pages such as Breaker Families, Breakers, Selectivity Records, and the Selectivity Explorer.
- **React Hook Form** – React Hook Form manages form state, submission, validation integration, and field-level errors for CRUD forms throughout the application.
- **Zod** – Zod defines type-safe validation schemas that validate form input and help ensure data satisfies the application's expected structure before it is submitted.
- **Material UI (MUI)** – Material UI provides reusable UI components, layouts, tables, dialogs, forms, navigation elements, and consistent styling across the frontend.

### Backend

- **Node.js (LTS)** – Node.js provides the server-side JavaScript runtime used to execute the backend API and application services.
- **TypeScript** – TypeScript adds static typing to backend entities, request and response models, services, repositories, controllers, and other server-side application code.
- **ExpressJS** – ExpressJS provides the HTTP server and middleware pipeline used to expose application endpoints and process incoming API requests.
- **REST API** – REST endpoints provide conventional CRUD operations for application resources such as Breaker Families, Breakers, and Selectivity Records.
- **GraphQL (Apollo Server)** – Apollo Server provides a GraphQL endpoint that allows clients to request precisely the fields and related data they need while demonstrating an alternative API approach alongside REST.
- **Prisma ORM** – Prisma provides type-safe database access, schema modeling, migrations, relationships, and CRUD operations between the backend services and PostgreSQL database.
- **Zod or class-validator** – Backend validation protects API boundaries by verifying incoming request payloads, parameters, and other user-supplied data before they reach the business and persistence layers.

### Database and Caching

- **PostgreSQL** – PostgreSQL acts as the primary relational database for persistent application data such as Breaker Families, Breakers, Selectivity Records, and their relationships.
- **Redis** – Redis provides high-speed in-memory caching for frequently accessed or computationally reusable data, reducing unnecessary database work and improving API response times.

### Security

- **Helmet** – Helmet improves Express application security by automatically configuring HTTP response headers that help protect against common web vulnerabilities.
- **Rate Limiting** – Rate limiting restricts the number of requests a client can make within a defined time window, helping protect APIs from abuse, accidental request floods, and denial-of-service attempts.
- **Input Validation** – Input validation ensures request bodies, route parameters, query parameters, and form data meet the expected schema before being processed or stored.

### DevOps and Infrastructure

- **Docker** – Docker packages the frontend, backend, and supporting services into reproducible containers so the application behaves consistently across development, testing, and deployment environments.
- **GitHub Actions** – GitHub Actions automates CI/CD workflows such as dependency installation, linting, type checking, testing, application builds, container image creation, and deployment.
- **Terraform** – Terraform defines AWS infrastructure as code so cloud resources can be created, reviewed, versioned, and reproduced consistently across environments.
- **AWS ECS Fargate** – AWS ECS Fargate runs the containerized backend without requiring the application team to provision or manage the underlying EC2 servers.
- **Amazon RDS for PostgreSQL** – Amazon RDS provides a managed PostgreSQL environment for production application data while AWS handles infrastructure tasks such as backups, maintenance, and database availability.
- **Amazon ElastiCache for Redis** – Amazon ElastiCache provides a managed Redis service for production caching without requiring the application to operate its own Redis infrastructure.
- **AWS CloudFront + S3** – Amazon S3 hosts the built frontend static files, while CloudFront distributes those files through a Content Delivery Network (CDN) for faster and more efficient delivery to users.
- **CloudWatch** – Amazon CloudWatch collects application and AWS infrastructure logs and metrics so the deployed environment can be monitored and operational problems can be investigated.

### Observability

- **Pino Structured Logging** – Pino produces fast, structured JSON logs containing useful application and request context, making backend activity easier to search, analyze, and correlate.
- **OpenTelemetry** – OpenTelemetry instruments application operations and distributed requests so traces, metrics, and related telemetry can be correlated across application components.
- **AWS CloudWatch** – CloudWatch centralizes operational logs and metrics from the application and AWS services and provides dashboards, monitoring, and alarms for production workloads.
- **Error Tracking** – Error tracking captures unhandled application failures together with useful diagnostic context so production errors can be identified, investigated, and resolved more efficiently.

---

# Client

## `client`

Contains the React 19 and TypeScript frontend application built with Vite.

### Client configuration

- `client/.env` - Stores local frontend environment-variable values such as API endpoints and should normally not be committed.
- `client/.env.example` - Documents the frontend environment variables required to run the application without containing environment-specific secrets.
- `client/.gitignore` - Defines frontend-specific files and directories that Git should ignore.
- `client/eslint.config.js` - Configures ESLint rules and plugins used to identify code-quality and TypeScript/React issues in the frontend.
- `client/index.html` - Provides the HTML entry document into which Vite mounts the React application.
- `client/package-lock.json` - Locks the exact npm dependency versions used by the frontend for reproducible installations.
- `client/package.json` - Declares frontend npm dependencies, project metadata, and scripts such as development, build, and lint commands.
- `client/README.md` - Contains documentation specifically related to installing, running, and developing the frontend application.
- `client/tsconfig.app.json` - Defines TypeScript compiler settings specifically for frontend application source files.
- `client/tsconfig.json` - Provides the root TypeScript configuration and references the frontend's specialized TypeScript configuration files.
- `client/tsconfig.node.json` - Defines TypeScript compiler settings for Node-based frontend tooling such as the Vite configuration.
- `client/vite.config.ts` - Configures Vite's development server, build process, plugins, and other frontend build behavior.

---

# Client Public Assets

## `client/public`

Contains static assets that Vite serves directly without processing them as source modules.

- `client/public/favicon.svg` - Provides the SVG favicon displayed for the application in the browser.
- `client/public/icons.svg` - Stores SVG icons that can be referenced by the frontend UI.

---

# Client Source

## `client/src`

Contains the frontend application's React, TypeScript, state-management, API, GraphQL, feature, layout, and page source code.

- `client/src/index.css` - Defines global CSS styles applied across the frontend application.
- `client/src/main.tsx` - Acts as the frontend bootstrap entry point that creates the React root and starts the application.
- `client/src/vite-env.d.ts` - Provides TypeScript declarations for Vite-specific features such as `import.meta.env`.

---

# Client REST API Infrastructure

## `client/src/api`

Contains shared infrastructure used to communicate with the backend REST API.

- `client/src/api/httpClient.ts` - Provides the reusable HTTP client responsible for sending REST requests and handling common API request and response behavior.

---

# Client Application Infrastructure

## `client/src/app`

Contains application-wide configuration for React providers, routing, Redux, TanStack Query, hooks, and theming.

- `client/src/app/App.tsx` - Defines the top-level React application component used to render the configured application.
- `client/src/app/AppProviders.tsx` - Composes application-wide providers such as Redux, TanStack Query, Apollo Client, and Material UI around the React component tree.
- `client/src/app/hooks.ts` - Provides typed Redux hooks so components can safely access dispatch and application state.
- `client/src/app/queryClient.ts` - Creates and configures the TanStack Query client used by REST-based server-state queries and mutations.
- `client/src/app/router.tsx` - Defines the application's React Router route hierarchy and maps URL paths to page components.
- `client/src/app/store.ts` - Creates and configures the Redux Toolkit store and registers the application's Redux reducers.
- `client/src/app/theme.ts` - Defines the Material UI theme used to maintain consistent colors, typography, spacing, and component styling.

---

# Shared Client Components

## `client/src/components`

Contains reusable UI components that are not owned by one particular application feature.

### PagePlaceholder

- `client/src/components/PagePlaceholder/PagePlaceholder.tsx` - Provides a reusable placeholder page component for routes or application areas whose functionality has not yet been implemented.

---

# Breaker Family Feature

## `client/src/features/breakerFamilies`

Contains the REST-based frontend implementation for managing Breaker Family records.

### API

- `client/src/features/breakerFamilies/api/breakerFamilyApi.ts` - Defines REST API functions used to retrieve, create, update, and delete Breaker Family data.

### Components

- `client/src/features/breakerFamilies/components/BreakerFamilyForm.tsx` - Renders the reusable Breaker Family form and collects validated values for create and update operations.
- `client/src/features/breakerFamilies/components/BreakerFamilyFormDialog.tsx` - Wraps the Breaker Family form in a Material UI dialog for create and edit workflows.
- `client/src/features/breakerFamilies/components/DeleteBreakerFamilyDialog.tsx` - Displays a confirmation dialog before a Breaker Family record is deleted.

### Hooks

- `client/src/features/breakerFamilies/hooks/useBreakerFamilies.ts` - Provides TanStack Query hooks for loading and mutating Breaker Family data through the REST API.

### Schemas

- `client/src/features/breakerFamilies/schemas/breakerFamilySchema.ts` - Defines the Zod validation rules used to validate Breaker Family form data.

### Types

- `client/src/features/breakerFamilies/types/breakerFamily.types.ts` - Defines frontend TypeScript types and interfaces used by the Breaker Family feature.

---

# Breaker Feature

## `client/src/features/breakers`

Contains the REST-based frontend implementation for managing breakers and their relationship to Breaker Families.

### API

- `client/src/features/breakers/api/breakerApi.ts` - Defines REST API functions used to retrieve, create, update, and delete Breaker records.

### Components

- `client/src/features/breakers/components/BreakerForm.tsx` - Renders the reusable form used to enter and validate Breaker information.
- `client/src/features/breakers/components/BreakerFormDialog.tsx` - Hosts the Breaker form inside a Material UI dialog for create and edit operations.
- `client/src/features/breakers/components/DeleteBreakerDialog.tsx` - Displays a confirmation dialog before deleting a Breaker record.

### Hooks

- `client/src/features/breakers/hooks/useBreakers.ts` - Provides TanStack Query hooks for retrieving and modifying Breaker data through the REST API.

### Schemas

- `client/src/features/breakers/schemas/breakerSchema.ts` - Defines the Zod validation schema used by Breaker input forms.

### Types

- `client/src/features/breakers/types/breaker.types.ts` - Defines frontend TypeScript types and interfaces representing Breakers and their related data.

---

# Selectivity Explorer Feature

## `client/src/features/explorer`

Contains the user-facing workflow for determining selectivity between upstream and downstream breakers.

### API

- `client/src/features/explorer/api/explorerApi.ts` - Defines the REST API request used by the Explorer to perform a selectivity lookup.

### Components

- `client/src/features/explorer/components/ExplorerForm.tsx` - Renders the Explorer input form where users select voltage, upstream breaker, and downstream breaker criteria.
- `client/src/features/explorer/components/ExplorerResult.tsx` - Displays the result returned from a selectivity lookup.
- `client/src/features/explorer/components/RecentSearches.tsx` - Displays recent Explorer searches stored in client-side application state.

### Hooks

- `client/src/features/explorer/hooks/useSelectivityLookup.ts` - Encapsulates the TanStack Query workflow used to execute selectivity lookup requests.

### Schemas

- `client/src/features/explorer/schemas/explorerSchema.ts` - Defines Zod validation rules for the Selectivity Explorer inputs.

### Store

- `client/src/features/explorer/store/explorerSlice.ts` - Defines the Redux Toolkit slice responsible for Explorer-specific client state such as recent searches.

### Types

- `client/src/features/explorer/types/explorer.types.ts` - Defines TypeScript types representing Explorer inputs, results, and related data.

---

# Preferences Feature

## `client/src/features/preferences`

Contains global user-interface preference state and controls.

- `client/src/features/preferences/preferencesControl.tsx` - Provides user-interface controls for changing application preferences.
- `client/src/features/preferences/preferencesSlice.ts` - Defines the Redux Toolkit slice used to store and update application preference state.

---

# Selectivity Record Feature

## `client/src/features/selectivityRecords`

Contains the REST-based frontend CRUD implementation for selectivity relationships between breakers.

### API

- `client/src/features/selectivityRecords/api/selectivityRecordApi.ts` - Defines REST API functions used to retrieve, create, update, and delete Selectivity Records.

### Components

- `client/src/features/selectivityRecords/components/DeleteSelectivityRecordDialog.tsx` - Displays a confirmation dialog before deleting a Selectivity Record.
- `client/src/features/selectivityRecords/components/SelectivityRecordForm.tsx` - Renders the form used to enter and validate Selectivity Record information.
- `client/src/features/selectivityRecords/components/SelectivityRecordFormDialog.tsx` - Hosts the Selectivity Record form in a Material UI dialog for create and update workflows.

### Hooks

- `client/src/features/selectivityRecords/hooks/useCreateSelectivityRecord.ts` - Provides the TanStack Query mutation used to create a Selectivity Record through the REST API.
- `client/src/features/selectivityRecords/hooks/useDeleteSelectivityRecord.ts` - Provides the TanStack Query mutation used to delete a Selectivity Record through the REST API.
- `client/src/features/selectivityRecords/hooks/useSelectivityRecords.ts` - Provides the TanStack Query query used to retrieve Selectivity Records from the REST API.
- `client/src/features/selectivityRecords/hooks/useUpdateSelectivityRecord.ts` - Provides the TanStack Query mutation used to update an existing Selectivity Record through the REST API.

### Schemas

- `client/src/features/selectivityRecords/schemas/selectivityRecordSchema.ts` - Defines the Zod validation rules used by the Selectivity Record forms.

### Types

- `client/src/features/selectivityRecords/types/selectivityRecord.types.ts` - Defines frontend TypeScript types and interfaces representing Selectivity Record data.

---

# Client GraphQL Layer

## `client/src/graphql`

Contains Apollo Client queries, mutations, hooks, types, and demonstration components for communicating with the server's GraphQL API.

---

## GraphQL Components

- `client/src/graphql/components/CreateBreakerFamilyForm.tsx` - Provides the Apollo-based form used to create a Breaker Family through a GraphQL mutation.
- `client/src/graphql/components/EditBreakerFamilyDialog.tsx` - Provides the Apollo-based dialog used to update an existing Breaker Family through a GraphQL mutation.
- `client/src/graphql/components/GraphQLBreakerFamilyManager.tsx` - Coordinates GraphQL Breaker Family display, edit, and delete operations and demonstrates Apollo mutation workflows.

---

## GraphQL Hooks

- `client/src/graphql/hooks/useGraphQLBreakerFamilies.ts` - Wraps Apollo's query functionality to retrieve Breaker Families through GraphQL.
- `client/src/graphql/hooks/useGraphQLBreakers.ts` - Wraps Apollo's query functionality to retrieve Breaker data through GraphQL.
- `client/src/graphql/hooks/useGraphQLSelectivityRecords.ts` - Wraps Apollo's query functionality to retrieve Selectivity Records through GraphQL.

---

## GraphQL Mutations

- `client/src/graphql/mutations/breakerFamilyMutations.ts` - Defines Apollo GraphQL mutation documents for creating, updating, and deleting Breaker Families.

---

## GraphQL Queries

- `client/src/graphql/queries/breakerFamilyQueries.ts` - Defines GraphQL query documents used to retrieve Breaker Family data.
- `client/src/graphql/queries/breakerQueries.ts` - Defines GraphQL query documents used to retrieve Breaker data and related Breaker Family information.
- `client/src/graphql/queries/selectivityRecordQueries.ts` - Defines GraphQL query documents used to retrieve Selectivity Records and their related upstream and downstream Breakers.

---

## GraphQL Types

- `client/src/graphql/types/graphqlTypes.ts` - Defines TypeScript interfaces representing GraphQL query results, mutation results, variables, and related application data.

---

# Client Layout

## `client/src/layouts/AppLayout`

Contains the shared application shell displayed around routed pages.

- `client/src/layouts/AppLayout/AppHeader.tsx` - Renders the application's main header area.
- `client/src/layouts/AppLayout/AppLayout.tsx` - Defines the primary page layout and renders routed page content inside the common application shell.
- `client/src/layouts/AppLayout/AppNavigation.tsx` - Renders the application's primary navigation using the configured navigation items.
- `client/src/layouts/AppLayout/navigationItems.ts` - Defines the centralized collection of application navigation destinations and their display metadata.

---

# Client Libraries

## `client/src/lib`

Contains reusable third-party library configuration that is not specific to a single feature.

- `client/src/lib/apolloClient.ts` - Creates and configures the Apollo Client instance, GraphQL HTTP connection, and in-memory GraphQL cache.

---

# Client Pages

## `client/src/pages`

Contains route-level React components responsible for assembling features into complete application pages.

- `client/src/pages/AboutPage/AboutPage.tsx` - Renders information describing the NEMA Breaker Selectivity Explorer application.
- `client/src/pages/BreakerFamiliesPage/BreakerFamiliesPage.tsx` - Provides the route-level user interface for REST-based Breaker Family CRUD operations.
- `client/src/pages/BreakersPage/BreakersPage.tsx` - Provides the route-level user interface for managing Breakers and their Breaker Family relationships.
- `client/src/pages/DashboardPage/DashboardPage.tsx` - Renders the application's main dashboard and entry-point content.
- `client/src/pages/GraphQLDemoPage/GraphQLDemoPage.tsx` - Demonstrates read-only GraphQL queries for Breaker Families, Breakers, and Selectivity Records through Apollo Client.
- `client/src/pages/GraphQLMutationDemoPage/GraphQLMutationDemoPage.tsx` - Demonstrates GraphQL create, update, and delete operations through Apollo Client mutations.
- `client/src/pages/NotFoundPage/NotFoundPage.tsx` - Renders the fallback page displayed when the requested application route does not exist.
- `client/src/pages/SelectivityExplorerPage/SelectivityExplorerPage.tsx` - Provides the route-level Selectivity Explorer interface for performing breaker selectivity lookups.
- `client/src/pages/SelectivityRecordsPage/SelectivityRecordsPage.tsx` - Provides the route-level interface for managing Selectivity Records through REST CRUD operations.

---

# Server

## `server`

Contains the Node.js, Express, REST, and Apollo GraphQL backend application.

### Server configuration

- `server/.env` - Stores local backend environment-variable values such as server configuration and should normally not be committed.
- `server/.env.example` - Documents the environment variables required by the backend without storing environment-specific secrets.
- `server/.gitignore` - Defines backend-specific files and directories that Git should ignore.
- `server/eslint.config.js` - Configures ESLint rules and plugins used to check the backend TypeScript source code.
- `server/package-lock.json` - Locks exact backend npm dependency versions to make dependency installations reproducible.
- `server/package.json` - Declares backend npm dependencies, project metadata, and scripts for development, builds, linting, and execution.
- `server/tsconfig.json` - Defines TypeScript compiler behavior for the Node.js backend.

---

# Server Entry Points

- `server/src/app.ts` - Creates and configures the Express application by registering middleware, API routes, and application-level request handling.
- `server/src/server.ts` - Acts as the backend process entry point that initializes required services and starts the HTTP server.

---

# Server Configuration

## `server/src/config`

Contains centralized backend application configuration.

- `server/src/config/env.ts` - Reads, validates, and exposes environment variables in a consistent form to the backend application.

---

# Server Controllers

## `server/src/controllers`

Contains REST controllers that translate incoming HTTP requests into service-layer calls and HTTP responses.

- `server/src/controllers/breaker.controller.ts` - Handles REST HTTP requests for Breaker retrieval, creation, updating, and deletion.
- `server/src/controllers/breakerFamily.controller.ts` - Handles REST HTTP requests for Breaker Family CRUD operations.
- `server/src/controllers/explorer.controller.ts` - Handles Explorer REST requests and returns breaker selectivity lookup results.
- `server/src/controllers/selectivityRecord.controller.ts` - Handles REST HTTP requests for Selectivity Record CRUD operations.

---

# Server Data

## `server/src/data`

Contains the current in-memory or seed data used by the application's repositories.

- `server/src/data/breakerFamilies.data.ts` - Defines the initial Breaker Family records available to the backend.
- `server/src/data/breakers.data.ts` - Defines the initial Breaker records and their associations with Breaker Families.
- `server/src/data/selectivityRecord.data.ts` - Defines the initial Selectivity Records used for CRUD operations and selectivity lookups.

---

# Server Errors

## `server/src/errors`

Contains application-specific backend error definitions.

- `server/src/errors/AppError.ts` - Defines the custom application error class used to carry controlled error messages and HTTP status information through the backend.

---

# Server GraphQL

## `server/src/graphql`

Contains Apollo Server configuration, GraphQL schema definitions, and GraphQL resolvers.

- `server/src/graphql/graphql.ts` - Creates and configures the Apollo Server instance using the application's GraphQL schema and resolver map.
- `server/src/graphql/resolvers.ts` - Provides the GraphQL resolver export or compatibility entry point used to assemble resolver definitions.

---

## GraphQL Resolvers

### `server/src/graphql/resolvers`

Contains resolver modules that translate GraphQL operations and relationship fields into calls to the existing backend services.

- `server/src/graphql/resolvers/index.ts` - Combines query, entity, relationship, and mutation resolver modules into the resolver object consumed by Apollo Server.
- `server/src/graphql/resolvers/breaker.resolver.ts` - Resolves Breaker-to-Breaker-Family and Breaker-Family-to-Breaker relationships for GraphQL responses.
- `server/src/graphql/resolvers/query.resolver.ts` - Implements root GraphQL query operations for Breaker Families, Breakers, Selectivity Records, and selectivity lookups.
- `server/src/graphql/resolvers/selectivity.resolver.ts` - Resolves upstream and downstream Breaker relationships for GraphQL Selectivity Records.

---

## GraphQL Schema

### `server/src/graphql/schema`

Contains the GraphQL schema used by Apollo Server.

- `server/src/graphql/schema/typeDefs.ts` - Defines GraphQL object types, input types, queries, mutations, relationships, and operation signatures exposed by the backend API.

---

# Server Middleware

## `server/src/middleware`

Contains reusable Express middleware executed during HTTP request processing.

- `server/src/middleware/errorHandler.ts` - Provides centralized Express error handling and converts application errors into consistent HTTP error responses.
- `server/src/middleware/notFoundHandler.ts` - Handles requests for unknown REST routes and returns the application's standard not-found response.
- `server/src/middleware/validateRequest.ts` - Validates incoming REST request data against Zod schemas before controller logic executes.

---

# Server Repositories

## `server/src/repositories`

Contains data-access logic and isolates services from the application's current data storage implementation.

- `server/src/repositories/breaker.repository.ts` - Provides data-access operations for retrieving, creating, updating, and deleting Breaker records.
- `server/src/repositories/breakerFamily.repository.ts` - Provides data-access operations for retrieving, creating, updating, and deleting Breaker Family records.
- `server/src/repositories/selectivityRecord.repository.ts` - Provides data-access operations for Selectivity Records, including finding records required by selectivity lookup logic.

---

# Server Routes

## `server/src/routes`

Contains Express REST route definitions that map HTTP endpoints to controllers and validation middleware.

- `server/src/routes/breaker.routes.ts` - Defines REST API endpoints for Breaker CRUD operations.
- `server/src/routes/breakerFamily.routes.ts` - Defines REST API endpoints for Breaker Family CRUD operations.
- `server/src/routes/explorer.routes.ts` - Defines the REST endpoint used to perform selectivity lookup requests.
- `server/src/routes/index.ts` - Combines feature-specific Express routers into the application's main REST API router.
- `server/src/routes/selectivityRecord.routes.ts` - Defines REST API endpoints for Selectivity Record CRUD operations.

---

# Server Validation Schemas

## `server/src/schemas`

Contains Zod schemas used to validate REST request parameters, query strings, and bodies before business logic runs.

- `server/src/schemas/breaker.schema.ts` - Defines server-side validation rules for Breaker create and update requests.
- `server/src/schemas/breakerFamily.schema.ts` - Defines server-side validation rules for Breaker Family create and update requests.
- `server/src/schemas/explorer.schema.ts` - Defines server-side validation rules for selectivity lookup requests.
- `server/src/schemas/selectivityRecord.schema.ts` - Defines server-side validation rules for Selectivity Record create and update requests.

---

# Server Services

## `server/src/services`

Contains application business logic and coordinates repositories without depending on REST or GraphQL transport details.

- `server/src/services/breaker.service.ts` - Implements Breaker business operations and coordinates Breaker data access through the repository layer.
- `server/src/services/breakerFamily.service.ts` - Implements Breaker Family business operations, validation, and repository interaction for both REST and GraphQL consumers.
- `server/src/services/explorer.service.ts` - Implements the application's breaker selectivity lookup business logic.
- `server/src/services/selectivityRecord.service.ts` - Implements Selectivity Record business operations and coordinates repository access.

---

# Server Domain Types

## `server/src/types`

Contains TypeScript types and interfaces representing the backend's domain models and operation inputs.

- `server/src/types/breaker.types.ts` - Defines the Breaker domain model, status values, and create/update input types.
- `server/src/types/breakerFamily.types.ts` - Defines the Breaker Family domain model and associated create/update input types.
- `server/src/types/explorer.types.ts` - Defines TypeScript types representing Explorer lookup inputs and results.
- `server/src/types/selectivityRecord.types.ts` - Defines the Selectivity Record domain model and associated operation input types.

---

# Architecture Quick Reference

The frontend REST flow is:

**Page → Feature Component → Feature Hook → TanStack Query → REST API Module → HTTP Client → Express Route → Validation Middleware → Controller → Service → Repository → Data**

The frontend GraphQL query flow is:

**Page → GraphQL Hook → Apollo `useQuery` → GraphQL Query → Apollo Server → Query Resolver → Service/Repository → Data**

The frontend GraphQL mutation flow is:

**Page/GraphQL Component → Apollo `useMutation` → GraphQL Mutation → Apollo Server → Mutation Resolver → Existing Service → Repository → Data → Apollo Cache/Refetch**

The Selectivity Explorer flow is:

**SelectivityExplorerPage → ExplorerForm → useSelectivityLookup → Explorer API → Explorer Route → Explorer Controller → Explorer Service → Selectivity Repository → ExplorerResult**

---

# Layer Responsibility Rule

When deciding where new code belongs, use the following rule:

- **Page** - Composes feature components into a routable screen.
- **Component** - Renders UI and handles user interaction.
- **Hook** - Encapsulates reusable React, TanStack Query, or Apollo behavior.
- **Schema** - Validates data shape and application input.
- **Type** - Describes data structures at TypeScript compile time.
- **Client API module** - Defines calls from the frontend to a backend API.
- **GraphQL query/mutation document** - Defines the data requested from or written through the GraphQL API.
- **Route** - Maps an HTTP URL and method to REST request processing.
- **Controller** - Translates an HTTP request and response into service calls.
- **GraphQL resolver** - Translates GraphQL fields and operations into service or repository calls.
- **Service** - Contains reusable business logic independent of REST or GraphQL.
- **Repository** - Encapsulates data-access operations.
- **Data** - Provides the current physical/in-memory data source.
- **Middleware** - Handles reusable HTTP request-processing concerns.
- **App configuration** - Configures application-wide infrastructure such as routing, state, themes, queries, GraphQL, and providers.