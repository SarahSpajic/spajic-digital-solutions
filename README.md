# Spajic Digital Solutions

A modern consulting website built with Next.js, Tailwind CSS, and Framer Motion.

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Local Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI:

```bash
npm install -g vercel
```

2. Run the deployment command:

```bash
vercel
```

3. Follow the prompts to link your project

### Setting Up Your Domain

After deployment:

1. Go to your project in the Vercel dashboard
2. Navigate to "Settings" > "Domains"
3. Add your custom domain: `spajicdigitalsolutions.com`
4. Configure your DNS settings as instructed by Vercel
5. Vercel will automatically provision SSL certificates

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
└── components/
    ├── Navigation.tsx  # Header navigation
    ├── Hero.tsx        # Hero section
    ├── Services.tsx    # Services section
    ├── About.tsx       # About section
    ├── Contact.tsx     # Contact form
    └── Footer.tsx      # Footer
```

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Deployment**: Vercel

## Customization

### Colors

The color scheme uses deep slate blues with gold accents. Modify the colors in `tailwind.config.ts` and `globals.css`.

### Content

Update the content in each component file under `src/components/`.

### Contact Form

The contact form currently simulates submission. To connect it to a backend:

1. Create an API route in `src/app/api/contact/route.ts`
2. Update the `handleSubmit` function in `Contact.tsx`
3. Consider using services like Resend, SendGrid, or Formspree

