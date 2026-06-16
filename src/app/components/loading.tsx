export default function Loading() {
  return (
    <main
      className="
      fixed
      inset-0
      z-[9999]
      bg-black
      text-white
      flex
      items-center
      justify-center
      overflow-hidden
      "
    >

      {/* Glow */}

      <div
        className="
        absolute
        w-[700px]
        h-[700px]
        rounded-full
        bg-orange-500/20
        blur-[180px]
        animate-pulse
        "
      />

      <div
        className="
        relative
        text-center
        "
      >

        <div
          className="
          text-orange-500
          text-lg
          tracking-[10px]
          "
        >
          WELCOME TO
        </div>

        <h1
          className="
          text-7xl
          md:text-9xl
          font-black
          mt-6
          animate-pulse
          "
        >
          TRANZO
        </h1>

        <p
          className="
          mt-8
          text-gray-400
          "
        >
          Premium Logistics Experience
        </p>


        {/* Loader */}

        <div
          className="
          mt-10
          w-72
          h-1
          bg-white/10
          rounded-full
          mx-auto
          overflow-hidden
          "
        >

          <div
            className="
            h-full
            bg-orange-500
            animate-[loading_2s_linear]
            "
          />

        </div>

      </div>

    </main>
  );
}