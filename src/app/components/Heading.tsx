export default function Heading({ hindi, title, text, light = false }: { hindi: string; title: string; text: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p lang="hi" className="font-semibold text-saffron">{hindi}</p>
      <h2 className={`mt-2 text-3xl font-extrabold md:text-5xl ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      <div className="road-line mx-auto mt-5" />
      <p className={`mt-5 ${light ? "text-white/75" : "text-slate-600"}`}>{text}</p>
    </div>
  );
}
