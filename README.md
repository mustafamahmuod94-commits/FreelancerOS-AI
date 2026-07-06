# FreelancerOS AI

FreelancerOS AI is a production-ready SaaS-style workspace for freelancers. It helps independent professionals manage client relationships, generate proposals, estimate project pricing, organize delivery tasks, and produce printable invoices without a backend or database.

## Live Demo

Coming soon: `https://your-vercel-url.vercel.app`

## Screenshots

Add screenshots after deployment:

- `screenshots/dashboard.png`
- `screenshots/proposal-generator.png`
- `screenshots/task-board.png`
- `screenshots/invoice-generator.png`

## Features

- Dashboard with active clients, ongoing projects, pending tasks, monthly revenue estimates, pipeline health, and delivery pulse.
- AI-style Proposal Generator for professional proposals, suggested timelines, client questions, and pricing ranges.
- Price Estimator for website type, page count, e-commerce, SEO, custom functionality, price range, delivery time, and complexity score.
- Client CRM with add, edit, delete, status tracking, project value, contact info, notes, and LocalStorage persistence.
- Trello-style Task Board with To Do, In Progress, Done columns, drag-and-drop movement, task creation, editing, deletion, and LocalStorage persistence.
- Invoice Generator with editable client information, service line items, total calculation, and print-ready export.
- Dark mode, glassmorphism, animated transitions, responsive mobile-first layouts, loading skeletons, empty states, and validation errors.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui-style local components
- Framer Motion
- Lucide Icons
- LocalStorage only
- Vercel deployment target

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

Open `http://localhost:3000`.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Vercel Deployment

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel.
3. Keep the default framework preset as Next.js.
4. Use the default build command: `npm run build`.
5. Deploy.
6. Add the deployed URL to the Live Demo section above.

No environment variables are required.

## TestSprite Workflow

TestSprite should be run against the deployed Vercel URL so browser storage, routing, responsive behavior, print views, and client-side interactions are tested in a production-like environment.

Recommended workflow:

```bash
testsprite init
testsprite run --url https://your-vercel-url.vercel.app
```

Quality loop:

1. Write: Implement or update a feature.
2. Verify: Run TestSprite against the deployed Vercel URL.
3. Fix: Address accessibility, interaction, layout, or behavior findings.
4. Rerun: Repeat TestSprite until the feature passes.

## Quality Practices

- Local-first data handling keeps the app deployable without a server.
- Reusable components keep UI behavior consistent across modules.
- Semantic labels, keyboard-focus styles, and accessible button names support accessibility best practices.
- Print CSS isolates invoices for clean export.
- The design avoids heavy assets and server calls for fast loading and strong Lighthouse potential.
- All stateful workflows are built for repeat testing through browser interactions.

## Performance Targets

- Lighthouse score above 90.
- Fast first load with no backend calls.
- Accessible form labels and controls.
- SEO-ready metadata in the App Router layout.
- Clean, modular component architecture.
