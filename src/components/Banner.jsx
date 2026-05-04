import { Button } from "@heroui/react";
import Link from "next/link";

const Banner = () => {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl shadow-2xl">
      {/* High-Resolution Summer Background with Zoom Effect */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 hover:scale-105" />

      {/* Sunny Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/40 via-transparent to-transparent" />

      {/* Main Content Area */}
      <div className="relative h-full w-full flex items-center bg-black/10">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl backdrop-blur-md bg-white/10 p-10 rounded-3xl border border-white/30 shadow-2xl">
            <span className="inline-block px-4 py-1 bg-yellow-400 text-black text-xs font-bold rounded-full mb-4 animate-bounce tracking-widest">
              HOT DEALS 🔥
            </span>

            <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight drop-shadow-2xl">
              Summer Sale <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-500">
                50% OFF
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 text-white font-medium drop-shadow-lg leading-relaxed">
              From premium sunglasses to essential summer skincare—discover
              everything you need for the season. Don't miss out on our
              exclusive hot deals!
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-7 text-lg rounded-xl shadow-[0_10px_25px_rgba(249,115,22,0.5)] border-none transition-all hover:-translate-y-1"
                >
                  Shop Now
                </Button>
              </Link>

              <Link href="#care-tips">
                <Button
                  size="lg"
                  variant="bordered"
                  className="text-white border-2 border-white/60 hover:bg-white hover:text-orange-600 font-bold px-10 py-7 text-lg rounded-xl backdrop-blur-xl transition-all hover:-translate-y-1"
                >
                  Care Tips
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
