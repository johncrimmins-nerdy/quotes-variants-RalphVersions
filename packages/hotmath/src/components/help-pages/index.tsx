import { HelpPage } from '@nrdy-marketing-engine/hotmath/@types/help-page';
import Link from 'next/link';

export default function HelpPages({ helpPages }: { helpPages: HelpPage[] }) {
  return (
    <div
      className="md:columns-2 xl:columns-3 gap-6 group mb-4
      [&>a]:break-inside-avoid [&>a]:-mx-2 [&>a]:block [&>a]:text-link [&>a]:p-2 [&>a:hover]:underline"
    >
      {helpPages.map((page) => (
        <Link href={`/hotmath/${page.slug}`} key={page.slug} prefetch={false}>
          {page.title}
        </Link>
      ))}
    </div>
  );
}
