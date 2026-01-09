# Kasparro

Kasparro is an AI-First SEO Platform designed to optimizing brand presence in Large Language Models (LLMs). It analyzes potential entity-gaps and provides actionable insights to improve visibility in AI-generated answers.

## Features

- **Entity Graph Analysis**: Understand how your brand is perceived by AI models.
- **Audit System**: Comprehensive scoring across multiple modules (Semantic Density, E-E-A-T, Sentiment, etc.).
- **Dashboard**: Visual overview of your AI visibility health.
- **Pipeline Visualization**: Interactive view of the optimization process.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn UI (Radix Primitives)
- **Icons**: Lucide React
- **Validation**: Zod & React Hook Form

## Project Architecture

Kasparro follows a modern Next.js App Router architecture, emphasizing separation of concerns and server-side optimization.

### Key Architectural Patterns

1.  **Route Groups**:
    - `(marketing)`: distinct layout for public facing pages (Home, About, Resources).
    - `dashboard`: application logic with protected access patterns.
    - `api`: backend logic serving data to the client.

2.  **Component Strategy**:
    - **UI Primitives** (`components/ui`): Reusable, accessible atoms based on Shadcn UI.
    - **Feature Components** (`components/dashboard`, `components/audit`): Domain-specific business logic.
    - **Marketing Components**: Visual-heavy components for the landing page.

3.  **Data Flow**:
    - Data is served via Next.js API Routes (`app/api/audit/route.ts`).
    - Fetched client-side comfortably using React hooks (`useEffect`, `fetch`) in `AuditShell`.
    - Forms use `react-hook-form` with `zod` schemas for robust client-side validation before submission.

## File Structure

```text
kass/
├── app/                        # Next.js App Router
│   ├── (marketing)/            # Public marketing pages (Route Group)
│   │   ├── about/              # About page
│   │   ├── platform/           # Platform details
│   │   └── page.tsx            # Landing page
│   ├── api/                    # API Routes
│   │   └── audit/              # Audit data endpoint
│   ├── audit/                  # Audit execution page
│   ├── dashboard/              # Product Dashboard
│   │   ├── error.tsx           # Error boundary
│   │   ├── loading.tsx         # Loading state
│   │   └── page.tsx            # Dashboard view
│   ├── global-error.tsx        # Global error handler
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles (Tailwind)
├── components/                 # React Components
│   ├── audit/                  # Audit specific components
│   │   ├── AuditShell.tsx      # Main audit container
│   │   └── ...
│   ├── dashboard/              # Dashboard components
│   │   └── AddBrandForm.tsx    # Brand creation form
│   ├── marketing/              # Landing page components
│   └── ui/                     # Shared UI primitives (Buttons, Cards, etc.)
├── lib/                        # Utilities
│   ├── audit-data.ts           # Types and Mock Data
│   └── utils.ts                # Helper functions
└── public/                     # Static assets
```

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/arin-balyan1/kasparro-assignment.git
    cd kass
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the app**:
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev`: Start dev server.
- `npm run build`: Build for production.
- `npm run start`: Start production server.
- `npm run lint`: Run ESLint.
