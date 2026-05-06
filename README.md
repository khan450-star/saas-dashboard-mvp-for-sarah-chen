# SaaS Dashboard MVP

A modern SaaS dashboard built with Next.js 14, TypeScript, Tailwind CSS, and Stripe integration.

## Features

- 🔐 Authentication with NextAuth.js
- 💳 Stripe subscription billing
- 📊 Dashboard with metrics widgets
- ⚙️ User settings and profile management
- 📱 Responsive design
- 🎨 Beautiful UI with Tailwind CSS
- 📈 PostHog analytics integration

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js v5
- **Payments**: Stripe
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety
- **Analytics**: PostHog

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd saas-dashboard-mvp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Update `.env.local` with your actual values:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
POSTHOG_KEY="phc_..."
POSTHOG_HOST="https://app.posthog.com"
```

4. Set up the database:
```bash
npm run db:push
npm run db:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

The app uses SQLite for development. To set up the database:

```bash
# Push the schema to the database
npm run db:push

# Seed the database with sample data
npm run db:seed
```

## Stripe Setup

For local development with Stripe webhooks:

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Login to Stripe CLI: `stripe login`
3. Forward events to your webhook endpoint:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```
4. Copy the webhook signing secret to your `.env.local`

## Default Login

After running the seed script, you can login with:
- Email: `sarah.chen@example.com`
- Password: `password123`

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── api/            # API routes
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard pages
│   └── checkout/       # Checkout success/cancel
├── components/         # React components
├── lib/               # Utilities and configurations
prisma/                # Database schema and migrations
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|---------|
| `DATABASE_URL` | SQLite database URL | Yes |
| `NEXTAUTH_SECRET` | NextAuth.js secret key | Yes |
| `NEXTAUTH_URL` | Application URL | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |
| `POSTHOG_KEY` | PostHog project key | Optional |
| `POSTHOG_HOST` | PostHog host URL | Optional |

## Deployment

This app is designed to be deployed on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

For production, consider using PostgreSQL instead of SQLite.

## Security Considerations

- All API routes include proper authentication checks
- Input validation with Zod schemas
- Stripe webhook signature verification
- Rate limiting on authentication endpoints
- Secure password hashing with bcrypt

## License

MIT License