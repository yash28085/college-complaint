import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Logo</h3>
            <p className="text-zinc-400 text-sm">
              Building the future of web applications with cutting-edge technology.
            </p>
          </div>

          {/* Product Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold mb-2">Product</h4>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Features
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Pricing
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Security
            </Link>
          </div>

          {/* Company Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold mb-2">Company</h4>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              About
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Blog
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Careers
            </Link>
          </div>

          {/* Legal Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold mb-2">Legal</h4>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Privacy
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Terms
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors text-sm">
              Contact
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-400 text-sm">
            © 2024 Your Company. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
              Twitter
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
              GitHub
            </Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
