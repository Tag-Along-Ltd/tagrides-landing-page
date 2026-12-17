import { notFound } from 'next/navigation';

// Leftover from the site template (placeholder content, not TagRides).
// Kept in the tree for local reference only; never served in production.
// Netlify also forces a 404 for this route (netlify.toml).
export default function TemplateLeftoverLayout({ children }) {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }
  return children;
}
