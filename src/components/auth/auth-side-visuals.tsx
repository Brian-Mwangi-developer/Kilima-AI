"use client";

import { motion } from "framer-motion";
import {
    CheckCircle2,
    Cpu,
    Database,
    Leaf,
    Mail,
    MessageSquare,
    Shield,
    Terminal,
    Zap
} from "lucide-react";
import React, { useEffect, useState } from "react";

// --- ASSETS ---
const GRID_PATTERN = `linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)`;

// --- COMPONENTS ---

const steps = [
    {
        title: "Analyzing Support Tickets...",
        icon: MessageSquare,
        colorClass: "text-primary",
        detail: "Found 3 urgent issues in Zendesk"
    },
    {
        title: "Querying Database...",
        icon: Database,
        colorClass: "text-secondary",
        detail: "SELECT * FROM users WHERE status='churn_risk'"
    },
    {
        title: "Generating Report...",
        icon: Terminal,
        colorClass: "text-accent",
        detail: "Compiling Q3 metrics into PDF"
    },
    {
        title: "Workflow Complete",
        icon: CheckCircle2,
        colorClass: "text-success",
        detail: "Sent via Slack • Saved 15m"
    }
];

function ActiveAgentCard() {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => (prev + 1) % steps.length);
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-md rounded-2xl border border-border bg-white/90 dark:bg-background/90 p-6 shadow-2xl backdrop-blur-xl"
        >
            {/* Glow Effect behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-400/20 to-orange-200/10 dark:from-primary/20 dark:to-secondary/20 rounded-2xl blur-xl opacity-70 pointer-events-none"></div>

            {/* Card Header */}
            <div>
                Add Content Related to Kilima - By dev
            </div>
        </motion.div>
    );
}

type OrbitingIconProps = {
    icon: React.ElementType;
    delay: number;
    radius: number;
    colorClass: string;
};

function OrbitingIcon({ icon: Icon, delay, radius, colorClass }: OrbitingIconProps) {
    return (
        <motion.div
            className="absolute top-1/2 left-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: -delay }}
            style={{ width: radius * 2, height: radius * 2, x: -radius, y: -radius }}
        >
            <motion.div
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border flex items-center justify-center shadow-lg ${colorClass}`}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: -delay }}
                style={{
                    background:
                        colorClass.includes("primary")
                            ? "linear-gradient(135deg, #ffedd5 60%, #fdba74 100%)"
                            : colorClass.includes("secondary")
                                ? "linear-gradient(135deg, #fef9c3 60%, #fde68a 100%)"
                                : colorClass.includes("accent")
                                    ? "linear-gradient(135deg, #f3e8ff 60%, #c7d2fe 100%)"
                                    : colorClass.includes("success")
                                        ? "linear-gradient(135deg, #dcfce7 60%, #bbf7d0 100%)"
                                        : "white"
                }}
            >
                <Icon size={18} />
            </motion.div>
        </motion.div>
    );
}

function AuthSideHeader() {
    return (
        <div className="relative z-10">
            <div className="flex items-center gap-3 text-xl font-bold tracking-tight">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-neutral-900 dark:text-white">Kilima</span>
            </div>
        </div>
    );
}

function AuthSideBottom() {
    return (
        <div className="relative z-10 max-w-lg">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-medium mb-6 dark:bg-primary/10 dark:border-primary/20 dark:text-primary">
                    <Zap size={12} fill="currentColor" />
                    <span>Force Multiplier for Teams</span>
                </div>
                <h2 className="text-4xl font-bold tracking-tight leading-tight mb-4 text-neutral-900 dark:text-white">
                    Your capabilities, <br />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-orange-700 dark:from-primary dark:to-accent">
                        Multiplied.
                    </span>
                </h2>
                <p className="text-neutral-600 dark:text-muted-foreground text-lg leading-relaxed">
                    Don&apos;t replace your workforce—equip them. FlowForge gives every employee a fleet of autonomous agents to handle the busywork, so they can focus on the brilliance.
                </p>
            </motion.div>
        </div>
    );
}

function AuthSideBackground() {
    return (
        <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: GRID_PATTERN,
                    backgroundSize: "40px 40px"
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-100 via-transparent to-white dark:from-background dark:via-transparent dark:to-background"></div>
        </div>
    );
}

export default function AuthSideVisual() {
    return (
        <div className="relative h-full w-full overflow-hidden bg-white dark:bg-background flex flex-col justify-between p-8 md:p-12 text-foreground border-r border-border">
            {/* 1. Background Effects */}
            <AuthSideBackground />

            {/* 2. Header / Logo */}
            <AuthSideHeader />

            {/* 3. Center Visual (Orbits + Agent) */}
            <div className="relative z-10 flex-1 flex items-center justify-center">
                {/* Orbit Rings */}
                <div className="absolute border border-orange-200 dark:border-border rounded-full w-[300px] h-[300px] animate-pulse-slow"></div>
                <div className="absolute border border-orange-100 dark:border-border rounded-full w-[450px] h-[450px] opacity-50"></div>

                {/* Orbiting Tools */}
                <OrbitingIcon icon={Database} radius={150} delay={0} colorClass="text-primary" />
                <OrbitingIcon icon={Mail} radius={150} delay={5} colorClass="text-secondary" />
                <OrbitingIcon icon={Shield} radius={225} delay={2} colorClass="text-accent" />
                <OrbitingIcon icon={Cpu} radius={225} delay={12} colorClass="text-success" />

                {/* Central Card */}
                <ActiveAgentCard />
            </div>

            {/* 4. Bottom Content (Value Prop) */}
            <AuthSideBottom />
        </div>
    );
}