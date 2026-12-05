
import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

const footerLinks = {
  explore: [
    { label: "All Designs", href: "#designs" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Businesses", href: "#businesses" },
  ],
  account: [
    { label: "Sign In", href: "/auth" },
    { label: "Get Started", href: "/auth" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[#EEEAF3] bg-[#FAF9FC]">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8">

        {/* Main footer */}
        <div className="grid gap-12 border-b border-[#EAE5EF] pb-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <Image
                src="/Ebrandix-logo-light.png"
                alt="Ebrandix"
                width={160}
                height={48}
                className="h-auto w-36 object-contain"
              />
            </Link>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              Beautiful ready-made social media designs for businesses.
              Make every post look a little more professional with Ebrandix.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E1EF] bg-white text-gray-600 transition hover:border-[#7536C9] hover:text-[#7536C9]"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E1EF] bg-white text-gray-600 transition hover:border-[#7536C9] hover:text-[#7536C9]"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="mailto:erocialmedia@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E1EF] bg-white text-gray-600 transition hover:border-[#7536C9] hover:text-[#7536C9]"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-[#211A2E]">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition hover:text-[#7536C9]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-[#211A2E]">
              Your Account
            </h3>

            <ul className="space-y-4">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition hover:text-[#7536C9]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-[#211A2E]">
              Get in Touch
            </h3>

            <a
              href="mailto:erocialmedia@gmail.com"
              className="group inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#7536C9]"
            >
              erocialmedia@gmail.com
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Ebrandix. All rights reserved.
          </p>

          <p className="text-xs text-gray-400">
            Made for businesses that want to stand out.
          </p>
        </div>
      </div>
    </footer>
  );
}
