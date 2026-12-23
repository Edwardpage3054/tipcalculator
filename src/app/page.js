import { notFound } from 'next/navigation';

// starwart.com homepage. Empty for now, so it shows a 404.
// The tip calculator is in src/app/tipcalculator/page.js
export default function Home() {
  notFound();
}
