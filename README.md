# Veritas Registration System

## Project Overview

Veritas is a comprehensive event registration system built for Jesus Youth Pala, designed to facilitate seamless registration for their faith-based events. The application provides a modern, user-friendly interface for participants to register for events while offering administrators secure access to view and manage registrations.

The system emphasizes security, accessibility, and a beautiful spiritual design that reflects the organization's mission of "Seeking Truth, Living Faith."

## Features

- **User-Friendly Registration Form**: Intuitive registration process with real-time form validation
- **Public Registration Details Viewing**: Dedicated page for viewing all event registrations
- **Supabase Backend Integration**: Robust database management with real-time capabilities
- **Row Level Security (RLS)**: Advanced data access control for secure data management
- **Responsive Design**: Mobile-first approach ensuring accessibility across all devices
- **Real-time Validation**: Immediate feedback on form inputs using Zod schema validation
- **Duplicate Prevention**: Email-based duplicate registration prevention
- **Modern UI Components**: Beautiful, accessible components using shadcn/ui
- **Animated Backgrounds**: Engaging particle animations and gradient backgrounds
- **Fee Status Tracking**: Built-in payment status management
- **Email Confirmation**: Automated confirmation system for successful registrations

## Tech Stack

- **Frontend Framework**: [Next.js 13](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) for type safety
- **UI Framework**: [React 18](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for responsive design
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) with Radix UI primitives
- **Form Management**: [React Hook Form](https://react-hook-form.com/) with Zod validation
- **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL with real-time features)
- **Icons**: [Lucide React](https://lucide.dev/) for consistent iconography
- **Animations**: Custom CSS animations with Tailwind utilities

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js**: Version 18.0 or higher ([Download here](https://nodejs.org/))
- **npm** or **yarn**: Package manager (comes with Node.js)
- **Git**: For version control ([Download here](https://git-scm.com/))
- **Supabase Account**: Free account at [supabase.com](https://supabase.com/)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/dariogeorge21/veritas-registration.git
cd veritas-registration
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

### 3. Environment Variables Setup

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Add your Supabase credentials to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**To get these values:**
1. Go to your [Supabase Dashboard](https://app.supabase.com/)
2. Select your project
3. Go to Settings > API
4. Copy the Project URL and anon/public key

## Database Setup

### 1. Create Supabase Project

1. Visit [Supabase](https://app.supabase.com/) and create a new project
2. Choose a project name (e.g., "veritas-registration")
3. Set a secure database password
4. Select a region close to your users

### 2. Run Database Migrations

Execute the following SQL files in order through the Supabase SQL Editor:

#### Step 1: Create Main Tables and Policies
```sql
-- Run the contents of: supabase/migrations/20251016120532_create_veritas_registrations.sql
```

#### Step 2: Add Public View
```sql
-- Run the contents of: supabase/migrations/20251016_add_public_registration_view.sql
```

### 3. Verify Setup

Ensure the following are created:
- Table: `veritas_registrations`
- View: `public_registrations_view`
- RLS policies are enabled
- Triggers for `updated_at` timestamp

## Running the Application

### Development Mode

```bash
npm run dev
# or
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
# or
yarn build
yarn start
```

### Type Checking

```bash
npm run typecheck
# or
yarn typecheck
```

### Linting

```bash
npm run lint
# or
yarn lint
```

## Project Structure

```
veritas-reg/
├── app/                          # Next.js App Router directory
│   ├── components/              # Page-specific components
│   │   ├── ParticleBackground.tsx
│   │   ├── RegistrationDetails.tsx
│   │   └── RegistrationForm.tsx
│   ├── registration-details/    # Registration viewing page
│   │   └── page.tsx
│   ├── globals.css             # Global styles and Tailwind imports
│   ├── layout.tsx              # Root layout component
│   └── page.tsx                # Home page with registration form
├── components/                  # Reusable UI components
│   └── ui/                     # shadcn/ui components
├── hooks/                      # Custom React hooks
│   └── use-toast.ts
├── lib/                        # Utility functions and configurations
│   ├── supabase/              # Supabase client and types
│   │   ├── client.ts
│   │   └── types.ts
│   ├── validations/           # Zod schemas for form validation
│   │   └── registration.ts
│   └── utils.ts               # General utility functions
├── supabase/                   # Database migrations and schemas
│   └── migrations/
├── components.json             # shadcn/ui configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies and scripts
```

## Available Routes

### `/` - Registration Page
- **Purpose**: Main registration form for event participants
- **Features**: 
  - Form validation with real-time feedback
  - Duplicate email prevention
  - Success confirmation with animation
  - Mobile-responsive design

### `/registration-details` - View Registrations
- **Purpose**: Public view of all event registrations
- **Features**:
  - Searchable registration list
  - Filter by college type, fee status, etc.
  - Export functionality
  - Real-time updates

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key | Yes |

**Security Note**: The `NEXT_PUBLIC_` prefix makes these variables available to the browser. The anon key is safe for public use as it only provides the permissions defined by your RLS policies.

## Database Schema

### `veritas_registrations` Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique registration identifier |
| `name` | text | NOT NULL | Participant's full name |
| `email` | text | NOT NULL, UNIQUE | Email address (prevents duplicates) |
| `phone_number` | text | NOT NULL | 10-digit phone number |
| `college` | text | NOT NULL | College/institution name |
| `college_type` | text | NOT NULL | Type of college (Engineering, Arts & Science, etc.) |
| `parish_name` | text | NOT NULL | Parish affiliation |
| `home` | text | NOT NULL | Home location/address |
| `fee_status` | text | NOT NULL | Payment status ("Paid" or "Unpaid") |
| `created_at` | timestamptz | DEFAULT now() | Registration timestamp |
| `updated_at` | timestamptz | DEFAULT now() | Last update timestamp |

### Row Level Security (RLS) Policies

- **Public Registration**: Anonymous users can insert new registrations
- **Authenticated Read**: Authenticated users can view all registrations
- **Authenticated Update**: Authenticated users can modify registrations
- **Public View**: Anonymous users can read through the public view

## Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow ESLint configuration
- Use Prettier for code formatting
- Implement proper error handling
- Add appropriate ARIA labels for accessibility

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Testing
- Test all form validations thoroughly
- Verify RLS policies work correctly
- Test on multiple devices and browsers
- Ensure accessibility standards are met

## Deployment

The application can be deployed on various platforms:

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Similar process to Vercel
- **Railway**: Direct deployment from GitHub
- **Self-hosted**: Use `npm run build` and serve the `out` directory

## License

This project is developed for Jesus Youth Pala. For licensing inquiries, please contact the organization directly.

---

**"I am the way, the truth, and the life" - John 14:6**

*May God bless you abundantly*
