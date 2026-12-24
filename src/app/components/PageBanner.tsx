import Image from "next/image";

export default function PageBanner({ hindi, title, text, image, children }: {
  hindi: string; title: string; text: string; image: string; children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[480px] items-end overflow-hidden pt-20">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/40" />
      <div className="relative mx-auto w-full max-w-[1300px] px-5 py-16 lg:px-8">
        <p lang="hi" className="text-lg font-semibold text-[#ffc53d]">{hindi}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl leading-8 text-white/85">{text}</p>
        {children}
      </div>
      <div className="truck-stripe absolute inset-x-0 bottom-0" />
    </section>
  );
}
