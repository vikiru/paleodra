import Link from 'next/link';

export function Logo() {
  return (
    <section id="logo">
      <Link href="/">
        <span className="logo gradient text-2xl font-bold">Paleodra</span>
      </Link>
    </section>
  );
}
