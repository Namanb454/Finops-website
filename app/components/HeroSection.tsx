"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

// Particle Wave Canvas Animation
function ParticleWave() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let time = 0;

        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        };

        const draw = () => {
            const rect = canvas.getBoundingClientRect();
            ctx.clearRect(0, 0, rect.width, rect.height);

            const cols = 80;
            const rows = 40;
            const spacing = rect.width / cols;

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * spacing;
                    const baseY = rect.height * 0.5;

                    // Create wave effect
                    const wave1 = Math.sin((i * 0.1) + time * 0.02) * 30;
                    const wave2 = Math.sin((i * 0.05) + (j * 0.1) + time * 0.015) * 20;
                    const wave3 = Math.cos((j * 0.08) + time * 0.01) * 15;

                    const y = baseY + wave1 + wave2 + wave3 + (j - rows / 2) * 8;

                    // Distance from center for fading
                    const centerX = rect.width / 2;
                    const distFromCenter = Math.abs(x - centerX) / centerX;
                    const opacity = Math.max(0, 0.6 - distFromCenter * 0.5) * (1 - j / rows * 0.7);

                    // Size based on position
                    const size = Math.max(1, 2 - distFromCenter);

                    ctx.beginPath();
                    ctx.arc(x, y, size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(15, 23, 42, ${opacity})`;
                    ctx.fill();
                }
            }

            time++;
            animationId = requestAnimationFrame(draw);
        };

        resize();
        draw();

        window.addEventListener("resize", resize);

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.8 }}
        />
    );
}

// Feature Card Component
interface FeatureCardProps {
    label: string;
    title: string;
    description: string;
    buttonText: string;
    buttonVariant?: "primary" | "secondary";
}

function FeatureCard({
    label,
    title,
    description,
    buttonText,
    buttonVariant = "primary",
}: FeatureCardProps) {
    return (
        <div className="card p-8 flex flex-col h-full">
            <span className="label-chip mb-4 self-start">{label}</span>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">{title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                {description}
            </p>
            <Link
                href="#"
                className={buttonVariant === "primary" ? "btn-primary self-start" : "btn-secondary self-start"}
            >
                {buttonText}
            </Link>
        </div>
    );
}

export default function HeroSection() {
    return (
        <section className="relative min-h-screen pt-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Hero Content */}
                <div className="pt-16 lg:pt-24 pb-8">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight mb-6">
                            <span className="font-[inter]">Intelligent FinOps</span>
                            <br />
                            <span className="text-accent font-serif italic">With AI precision</span>
                        </h1>
                        <p className="text-lg text-slate-600 leading-relaxed max-w-lg mb-8">
                            Powering how cloud costs work. The intelligent layer between
                            engineering and finance through AI.
                        </p>
                        <Link href="#contact" className="btn-primary">
                            Get Started
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Particle Wave Animation Area */}
                <div className="relative h-64 lg:h-80 my-8">
                    <ParticleWave />
                </div>

                {/* Feature Cards Grid */}
                <div className="grid md:grid-cols-2 gap-6 pb-16">
                    <FeatureCard
                        label="For Engineering Teams"
                        title="Cost Optimization"
                        description="By getting into the depth of your cloud infrastructure and understanding its true potential, we can give the most attractive cost optimization recommendations."
                        buttonText="Explore"
                        buttonVariant="primary"
                    />
                    <FeatureCard
                        label="For Finance Teams"
                        title="Financial Insights"
                        description="Quper's agentic workflow helps you codify your budgeting principles, automate forecasting, and uncover the patterns that leads to better decisions."
                        buttonText="Explore"
                        buttonVariant="secondary"
                    />
                </div>
            </div>
        </section>
    );
}
