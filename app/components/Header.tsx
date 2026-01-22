"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass shadow-sm" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 flex items-center justify-center">
                            <svg
                                viewBox="0 0 40 40"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-8 h-8"
                            >
                                <rect x="8" y="8" width="10" height="10" rx="2" fill="#0f172a" />
                                <rect x="22" y="8" width="10" height="10" rx="2" fill="#0f172a" />
                                <rect x="8" y="22" width="10" height="10" rx="2" fill="#0f172a" />
                                <rect x="22" y="22" width="10" height="10" rx="2" fill="#2563eb" />
                            </svg>
                        </div>
                        <span className="font-semibold text-xl tracking-tight">Quper</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link
                            href="#product"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Product
                        </Link>
                        <Link
                            href="#features"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Features
                        </Link>
                        <Link
                            href="#solutions"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Solutions
                        </Link>
                        <Link
                            href="#pricing"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Pricing
                        </Link>
                    </nav>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="#login"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Login
                        </Link>
                        <Link href="#contact" className="btn-primary text-sm">
                            Talk to us
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-slate-100">
                        <nav className="flex flex-col gap-4">
                            <Link
                                href="#product"
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
                            >
                                Product
                            </Link>
                            <Link
                                href="#features"
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
                            >
                                Features
                            </Link>
                            <Link
                                href="#solutions"
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
                            >
                                Solutions
                            </Link>
                            <Link
                                href="#pricing"
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
                            >
                                Pricing
                            </Link>
                            <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
                                <Link
                                    href="#login"
                                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2"
                                >
                                    Login
                                </Link>
                                <Link href="#contact" className="btn-primary text-sm text-center">
                                    Talk to us
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
