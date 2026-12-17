import { permanentRedirect } from 'next/navigation';

// The template page that lived here had placeholder content, not TagRides.
// Real pages still link to this path, so send visitors to the pricing section on the homepage.
// Netlify also redirects this path (netlify.toml).
export default function TemplateRedirectLayout() {
  permanentRedirect('/#pricing');
}
