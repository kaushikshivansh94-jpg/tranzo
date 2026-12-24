export default function Prose({ paragraphs, signature }: { paragraphs: string[]; signature?: string }) {
  return (
    <div className="mx-auto max-w-3xl space-y-5 leading-8 text-slate-700">
      {paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      {signature && <p className="font-bold text-navy">{signature}</p>}
    </div>
  );
}
