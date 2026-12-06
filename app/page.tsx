import Image from "next/image";
import Link from "next/link";
import banner from "./assets/banner.jpg";
import Hero from "./Hero"

export default function Home() {
  return (
    // <div className="flex flex-1 flex-col bg-[#E3DAC9] font-sans dark:bg-black">
    //   <section className="relative flex min-h-[70vh] w-full items-center overflow-hidden bg-[#000000] text-white">
    //     {/* Image occupies the right side on large screens, full bleed behind on small */}
    //     <div className="absolute inset-y-0 right-0 w-full lg:w-1/2">
    //       <Image
    //         src={banner}
    //         alt="Students learning together"
    //         fill
    //         sizes="(max-width: 1024px) 100vw, 50vw"
    //         className="object-cover object-center"
    //         priority
    //       />
    //     </div>

    //     {/* Gradient that blends the dark text side into the picture */}
    //     <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/85 to-[#000000]/40 lg:via-[#614d33]/80 lg:to-transparent" />

    //     <div className="relative z-10 w-full py-20 pl-6 pr-6 lg:pl-16">
    //       <div className="flex max-w-xl flex-col items-start gap-8 text-left">
    //         <blockquote className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
    //           &ldquo;Tell me and I forget, teach me and I remember, involve me
    //           and I learn.&rdquo;
    //           <footer className="mt-4 text-base font-normal text-white sm:text-lg">
    //             — Benjamin Franklin
    //           </footer>
    //         </blockquote>

    //         <p className="text-base leading-7 text-white sm:text-lg">
    //           TutorLoop is a community where students teach students — every
    //           question answered makes the whole loop smarter.
    //         </p>

    //         <Link href="/signup" className="btn btn-primary btn-lg">
    //           Get Started
    //         </Link>
    //       </div>
    //     </div>
    //   </section>
    // </div>
    <Hero />
  );
}
