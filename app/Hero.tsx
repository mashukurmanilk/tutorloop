
import Link from "next/link";
import Image from "next/image";
import banner from "./assets/banner.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#4a402c] text-white">

      {/* Mobile: image as the hero background with a tint for readability */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={banner}
          alt="A student learning with a tutor"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#4a402c]/75" />
      </div>

      {/* Soft glow behind the image */}
      <div className="pointer-events-none absolute right-0 top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#E3DAC9] blur-3xl lg:block" />
      {/* Hero content: text on the left, image card on the right */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-8 py-20 md:px-12 lg:grid-cols-2 lg:gap-25 xl:gap-36">

        {/* Left: quote, tagline and buttons */}
        <div className="max-w-xl">

          <h1 className="text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-5xl">
            “Tell me and I forget,
            teach me and I remember,
            involve me and I{" "}
            learn.”
          </h1>

          <p className="mt-5 text-base font-medium italic text-gray-300">
            — Benjamin Franklin
          </p>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
            TutorLoop is a community where students teach
            students — every question answered makes the
            whole loop smarter.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="inline-flex items-center gap-3 rounded-xl bg-[#1F5E5B] px-9 py-4 text-lg font-semibold shadow-lg shadow-blue-900/30 transition duration-300 hover:bg-[#19837e]"
            >
              Get Started
              <span className="text-2xl">→</span>
            </Link>

            <Link
              href="/tutors"
              className="inline-flex items-center rounded-xl border border-white/50 px-9 py-4 text-lg font-semibold transition hover:bg-white hover:text-[#07152e]"
            >
              Explore tutors
            </Link>
          </div>

        </div>

        {/* Right: smaller rounded image card (large screens only) */}
        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10 lg:aspect-[4/3] lg:h-[480px]">
            <Image
              src={banner}
              alt="A student learning with a tutor"
              width={960}
              height={720}
              priority
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </div>

      </div>

    </section>
  );
}
