export default function ContactDetails() {
  return (
    <main
      className="
      relative
      overflow-hidden
      min-h-screen
      bg-black
      text-white
      "
    >

      {/* Animated Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
          absolute
          w-[900px]
          h-[900px]
          rounded-full
          bg-orange-500/20
          blur-3xl
          animate-pulse
          -top-80
          -left-60
          "
        />

        <div
          className="
          absolute
          w-[700px]
          h-[700px]
          rounded-full
          bg-blue-500/20
          blur-3xl
          animate-bounce
          top-80
          right-0
          "
        />

      </div>


      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-8
        pt-40
        "
      >

        {/* Header */}

        <div className="text-center">

          <div
            className="
            inline-block
            bg-orange-500
            px-6
            py-3
            rounded-full
            "
          >
            CONTACT DETAILS
          </div>

          <h1
            className="
            mt-10
            text-6xl
            md:text-8xl
            font-black
            "
          >

            Let's

            <span className="text-orange-500">
              {" "}Connect
            </span>

          </h1>

          <p
            className="
            mt-8
            text-gray-300
            text-xl
            max-w-3xl
            mx-auto
            "
          >
            Reach our logistics team for
            transportation support and business
            inquiries.
          </p>

        </div>


        {/* Contact Cards */}

        <div
          className="
          grid
          md:grid-cols-3
          gap-8
          mt-24
          "
        >

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-10
            backdrop-blur-md
            hover:scale-105
            duration-500
            "
          >

            <h3 className="text-3xl font-bold">
              Phone
            </h3>

            <p className="mt-6 text-gray-400">
              +91 7060234005
            </p>

          </div>



          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-10
            backdrop-blur-md
            hover:scale-105
            duration-500
            "
          >

            <h3 className="text-3xl font-bold">
              Email
            </h3>

            <p className="mt-6 text-gray-400">
              Info@tranzoglobal.com
            </p>

          </div>



          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-10
            backdrop-blur-md
            hover:scale-105
            duration-500
            "
          >

            <h3 className="text-3xl font-bold">
              Office
            </h3>

            <p className="mt-6 text-gray-400">
              OFFICE NO.959, BUILDING NO.4, B.L SURI CHAMBER, CHAWRI BAZAR, DELHI-110006
            </p>

          </div>

        </div>


        {/* CTA */}

        <div
          className="
          mt-24
          text-center
          pb-24
          "
        >

          <a
            href="https://wa.me/917060234005"
            target="_blank"
            className="
            inline-block
            bg-green-500
            px-10
            py-5
            rounded-2xl
            text-xl
            "
          >

            Chat on WhatsApp

          </a>

        </div>

      </div>

    </main>
  );
}