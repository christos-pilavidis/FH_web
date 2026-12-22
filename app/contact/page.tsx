import { redirect } from 'next/navigation';

// Contact now lives on the home page. This keeps old links to /contact working.
export default function Page() {
  redirect('/#contact');
}
