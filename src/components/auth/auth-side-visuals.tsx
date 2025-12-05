"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    Bot,
    CheckCircle2,
    Cpu,
    Database,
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
            <div className="relative flex items-center justify-between mb-6 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="absolute inset-0 bg-orange-400 dark:bg-primary blur-md opacity-40 animate-pulse rounded-xl"></div>
                        <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-orange-300 dark:from-muted dark:to-background border border-border flex items-center justify-center">
                            <Bot size={20} className="text-orange-500 dark:text-primary" />
                        </div>
                    </div>
                    <div>
                        <div className="text-sm font-bold text-neutral-900 dark:text-foreground">Finance_Agent_01</div>
                        <div className="text-[10px] text-green-600 dark:text-success font-mono flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-success animate-pulse"></span>
                            ONLINE
                        </div>
                    </div>
                </div>
                <div className="text-[10px] font-mono text-neutral-400 dark:text-muted-foreground">v2.4.0</div>
            </div>

            {/* Active Step Animation */}
            <div className="relative h-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                    >
                        <div className={`flex items-center gap-2 text-sm font-bold ${steps[step].colorClass} mb-2`}>
                            {React.createElement(steps[step].icon, { size: 16 })}
                            {steps[step].title}
                        </div>
                        <div className="font-mono text-xs text-neutral-600 dark:text-muted-foreground bg-orange-50/70 dark:bg-background/30 p-3 rounded-lg border border-border">
                            &gt; {steps[step].detail}
                            <span className="animate-pulse inline-block ml-1 w-1.5 h-3 bg-orange-400 dark:bg-primary align-middle"></span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-1 w-full bg-orange-100 dark:bg-muted rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-600 dark:from-primary dark:to-secondary"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3.5, ease: "linear", repeat: Infinity }}
                />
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
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 dark:bg-primary shadow-lg shadow-orange-400/30 dark:shadow-primary/20">
                    <Zap size={20} fill="currentColor" className="text-white" />
                </div>
                <span className="text-neutral-900 dark:text-white">FlowForge</span>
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