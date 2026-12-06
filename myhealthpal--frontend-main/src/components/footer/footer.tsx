import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-[#1E1E2F] text-[#E8EAF6] py-16">
            <div className="w-full max-w-[80%] m-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
                <nav className="flex flex-col gap-2">
                    <span className="footer-title block mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">Services</span>
                    <Link href="/local-healthcare" className="link link-hover text-sm">Local Healthcare Services</Link>
                    <Link href="/local-healthcare" className="link link-hover text-sm">Emergency Hotlines</Link>
                    <Link href="/therapist" className="link link-hover text-sm">Mental Health Support</Link>
                </nav>
                <nav className="flex flex-col gap-2">
                    <span className="footer-title block mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">App</span>
                    <Link href="/assessment-user" className="link link-hover text-sm">Start Assessment</Link>
                    <Link href="/therapist" className="link link-hover text-sm">Pal-Chat</Link>
                    <Link href="/doctor" className="link link-hover text-sm">Doctor</Link>
                </nav>
                <nav className="flex flex-col gap-2">
                    <span className="footer-title block mb-2 text-xs font-semibold uppercase tracking-widest text-gray-400">About</span>
                    <Link href="/about-us" className="link link-hover text-sm">About Us</Link>
                </nav>
            </div>
            <div className="w-full max-w-[80%] m-auto mt-10 pt-6 border-t border-gray-700 text-xs text-gray-500">
                © {new Date().getFullYear()} myhealthpal. All rights reserved.
            </div>
        </footer>
    );
}
