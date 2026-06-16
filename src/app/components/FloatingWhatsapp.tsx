"use client";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917060234005"
      target="_blank"
      className="
      fixed
      bottom-8
      right-8
      z-[999]
      group
      "
    >

      <div
        className="
        absolute
        inset-0
        bg-green-500
        rounded-full
        animate-ping
        opacity-30
        "
      />

      <div
        className="
        relative
        w-16
        h-16
        rounded-full
        bg-green-500
        flex
        items-center
        justify-center
        shadow-[0_0_50px_rgba(34,197,94,.6)]
        hover:scale-110
        duration-300
        "
      >

        <span className="text-3xl">
          💬
        </span>

      </div>

    </a>
  );
}