import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="relative mt-24 overflow-hidden">
      {/* Top Decorative Line */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-orange-300 to-transparent dark:via-orange-500/20" />

      {/* Background Layer */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-[#0a0a0b]" />

      {/* Subtle Summer Glow */}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-tr 
        from-orange-500/5 via-transparent to-yellow-500/5 
        dark:from-orange-500/10 dark:to-yellow-500/10 blur-3xl"
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="SunCart logo"
                width={32}
                height={32}
                className="object-contain"
              />
              <h2 className="text-2xl font-black tracking-tighter text-orange-500">
                SunCart.
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400 max-w-xs font-medium">
              Your ultimate destination for summer essentials. Style, comfort,
              and protection under the sun.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-black dark:text-white mb-4 uppercase tracking-wider">
              Shop
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-orange-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-orange-500 transition"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/my-profile"
                  className="hover:text-orange-500 transition"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-bold text-black dark:text-white mb-4 uppercase tracking-wider">
              Support
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link
                  href="/about"
                  className="hover:text-orange-500 transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-orange-500 transition"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-orange-500 transition"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter/CTA Block */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-black dark:text-white uppercase tracking-wider">
              Stay Updated
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              Subscribe to get notified about our summer flash sales!
            </p>

            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl 
              bg-orange-500 text-white text-sm font-bold transition-all duration-200 
              hover:bg-orange-600 hover:scale-[1.02] shadow-lg shadow-orange-500/20"
            >
              Join Now
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px w-full bg-linear-to-r from-transparent via-gray-200 to-transparent dark:via-white/5" />

        {/* Bottom */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} SunCart Store. Built for the summer.
          </p>

          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-orange-500 transition">
              Facebook
            </Link>
            <Link href="#" className="hover:text-orange-500 transition">
              Instagram
            </Link>
            <Link href="#" className="hover:text-orange-500 transition">
              Twitter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
