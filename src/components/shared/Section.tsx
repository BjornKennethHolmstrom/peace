import type { ReactNode } from 'react';

type Props = { title: string; note?: string; id?: string; children: ReactNode };

// The title stays in its own column on wide screens, next to the text it belongs to
export default function Section({ title, note, id, children }: Props) {
  return (
    <section id={id} className="mt-14 border-t border-sea/20 pt-8 scroll-mt-6 grid md:grid-cols-[1fr_2fr] gap-x-12 gap-y-6">
      <div className="md:sticky md:top-8 self-start">
        <h2>{title}</h2>
        {note && <p className="mt-2 text-sm text-muted">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
