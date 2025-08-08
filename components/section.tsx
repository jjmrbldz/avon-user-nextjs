
export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <div className="space-y-2 text-sm leading-relaxed pl-4">{children}</div>
    </section>
  );
}