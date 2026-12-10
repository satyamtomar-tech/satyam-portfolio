import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Project({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <section>
      <h1>{p.title}</h1>
      <p>{p.text}</p>
      <div className="thumb big">Sample file will be added here</div>
      <Link href="/work" className="btn">Back to work</Link>
    </section>
  );
}
