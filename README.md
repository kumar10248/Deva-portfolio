

```markdown
# Portfolio Website

A personal portfolio website built with Next.js, React, and Tailwind CSS.

## Features

- Modern, responsive design
- Blog section with MDX support
- Dark mode support
- Resume page
- Project showcase
- Optimized images and assets

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MDX](https://mdxjs.com/)

## Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env.local file with required environment variables:
```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_USER_ID=
```

The contact form shows an error with a direct email link when these are missing.

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- src/constants/profile.ts - Personal details, experience, skills and achievements
- src/constants/products.tsx - Projects
- src/constants/caseStudies.ts - Project case studies
- src - Application source code
- public - Static assets
- fonts - Custom fonts
- lib - Utility functions and shared code
- .next - Next.js build output

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT

```