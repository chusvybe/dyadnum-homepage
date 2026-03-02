import Image from "next/image";
import GlassNavbar from "./GlassNavbar";
import GlassButton from "./glass-button";


const HeroSection = () => {
  return (
    <>
      {/* Hero section */}
      <div className="relative h-[900px] md:h-[1826px] flex flex-col items-center pt-24 md:pt-32 space-grotesk overflow-hidden">

        {/* Background Image — positioned absolutely with fill+object-cover instead of
            bg-cover CSS, so it never rescales/shifts when the viewport is dragged/resized */}
        <Image
          src="/bg-hero.webp"
          alt=""
          fill
          className="object-cover object-bottom pointer-events-none select-none"
          priority
          draggable={false}
        />

        {/* Navbar — direct child of hero so absolute positioning spans full width */}
        <div className="absolute top-[15px] md:top-[30px] left-0 w-full flex justify-center z-50">
          <GlassNavbar />
        </div>

        <div className="relative mx-auto flex flex-col items-center z-10">

          {/* Text Content */}
          <div className="text-center px-6 max-w-3xl z-10">
            <h1
              className="text-4xl md:text-6xl font-light leading-tight font-owners"
              style={{
                background: 'linear-gradient(0deg, #FFFFFF 0%, #999999 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              DeFi trading engine <span className="font-instrument-serif italic ">built</span>
              <br />
              <span className="font-instrument-serif italic">natively</span> for WhatsApp
            </h1>
            <p className="text-gray-400 mt-6 text-sm md:text-base max-w-lg mx-auto">
              The world's first WhatsApp native trade engine scaling DeFi where trust already lives
            </p>

            <div className="flex justify-center w-full sm:w-auto mt-8">
              <GlassButton isDark={true} className="">
                <button
                  type="submit"
                  className="cursor-pointer gap-2 px-6 py-2 w-[160px] h-[3.125rem] "
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs">↓</span> Learn More
                  </div>
                </button>
              </GlassButton>
            </div>
          </div>

          {/* Designed Phone Display */}
          <div className="relative mt-12 w-[265.17px] h-[320px] md:w-[705.55px] md:h-[864.12px] mx-auto">

            {/* Back Phone (Left) */}
            <div className="absolute left-0 top-0 w-[125px] md:w-[340px] animate-float-slow z-10">
              <div className="relative group" style={{ willChange: "filter, transform", transform: "translateZ(0)" }}>
                <div className="absolute -inset-4 bg-emerald-500/10 blur-[100px] rounded-full opacity-50" style={{ willChange: 'filter', transform: 'translateZ(0)' }} />
                <Image
                  src="/hero-left.webp"
                  alt="Dyadnum Interface"
                  width={400}
                  height={800}
                  className="object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.8)]"
                  priority
                  draggable={false}
                />
              </div>
            </div>

            {/* Front Phone (Right) */}
            <div className="absolute right-0 top-[15%] w-[124px] md:w-[338px] animate-float-fast z-20">
              <div className="relative" style={{ willChange: "filter, transform", transform: "translateZ(0)" }}>
                <div className="absolute -inset-4 bg-emerald-400/10 blur-[80px] rounded-full opacity-30" style={{ willChange: 'filter', transform: 'translateZ(0)' }} />
                <Image
                  src="/hero-right.webp"
                  alt="Dyadnum Cards"
                  width={340}
                  height={700}
                  className="object-contain drop-shadow-[0_50px_50px_rgba(0,0,0,0.9)]"
                  priority
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Blend Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-[200px] md:h-[400px] bg-linear-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />
      </div>
    </>
  );
};

export default HeroSection;
