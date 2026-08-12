"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Parameter = {
  name: string;
  value: string;
  unit: string;
  status: "Normal" | "Moderate" | "Warning";
  icon: string;
  percentage: number;
};

const parameters: Parameter[] = [
  {
    name: "Temperature",
    value: "82",
    unit: "°C",
    status: "Moderate",
    icon: "🌡️",
    percentage: 68,
  },
  {
    name: "Pressure",
    value: "7.2",
    unit: "bar",
    status: "Normal",
    icon: "◉",
    percentage: 72,
  },
  {
    name: "RPM",
    value: "1450",
    unit: "RPM",
    status: "Normal",
    icon: "⚙️",
    percentage: 58,
  },
  {
    name: "Vibration",
    value: "4.8",
    unit: "mm/s",
    status: "Moderate",
    icon: "〰️",
    percentage: 61,
  },
  {
    name: "Load",
    value: "72",
    unit: "%",
    status: "Normal",
    icon: "▣",
    percentage: 72,
  },
  {
    name: "Flow Rate",
    value: "86",
    unit: "m³/h",
    status: "Normal",
    icon: "↝",
    percentage: 78,
  },
];

const timelineEvents = [
  {
    year: "2023",
    title: "Machine Installed",
    description: "Centrifugal Pump P-101 entered operation.",
    icon: "⚙️",
  },
  {
    year: "2024",
    title: "Maintenance Event",
    description: "Routine maintenance completed.",
    icon: "🔧",
  },
  {
    year: "2025",
    title: "Bearing Repair",
    description: "Bearing replacement reduced vibration.",
    icon: "🛠️",
  },
  {
    year: "2026",
    title: "Current Condition",
    description: "Machine operating with moderate vibration.",
    icon: "🟢",
  },
];

const healthHistory = [
  { year: "2023", health: 94 },
  { year: "2024", health: 89 },
  { year: "2025", health: 84 },
  { year: "2026", health: 78 },
];

export default function DashboardPage() {
  const [healthScore, setHealthScore] = useState(78);
  const [showDetails, setShowDetails] = useState(false);

  const healthStatus = useMemo(() => {
    if (healthScore >= 85) return "Healthy";
    if (healthScore >= 70) return "Moderate";
    if (healthScore >= 50) return "Warning";
    return "Critical";
  }, [healthScore]);

  const healthMessage = useMemo(() => {
    if (healthScore >= 85) {
      return "Machine parameters are currently within a healthy operating range.";
    }

    if (healthScore >= 70) {
      return "The machine is operating, but some parameters should be monitored.";
    }

    if (healthScore >= 50) {
      return "Several parameters require closer engineering investigation.";
    }

    return "This simulated condition indicates a high-risk operating scenario.";
  }, [healthScore]);

  return (
    <main className="min-h-screen bg-[#f4f7f8] text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b3d35] text-xl text-white shadow-lg">
              ⚙
            </div>

            <div>
              <h1 className="text-lg font-bold text-[#0b3d35]">
                Mechanical Time Machine
              </h1>
              <p className="text-xs text-slate-400">AI Engineering Platform</p>
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="/dashboard"
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#0b6f60]"
            >
              Dashboard
            </Link>

            <Link
              href="/machines"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              Machines
            </Link>

            <Link
              href="/timeline"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              Timeline
            </Link>

            <Link
              href="/what-if"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              What-If
            </Link>

            <Link
              href="/simulator"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              Simulator
            </Link>
          </div>

          <Link
            href="/what-if"
            className="rounded-xl bg-[#0b3d35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#086f60]"
          >
            🌀 Time Travel
          </Link>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* HEADER */}
        <section className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-slate-400">
              <Link href="/" className="hover:text-[#0b8f7a]">
                Home
              </Link>
              <span>/</span>
              <span>Dashboard</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#092f2a] md:text-4xl">
                Machine Dashboard
              </h2>

              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                DEMO MACHINE
              </span>
            </div>

            <p className="mt-2 text-slate-500">
              Real-time style overview of the simulated machine condition.
            </p>
          </div>

          <Link
            href="/what-if"
            className="inline-flex items-center justify-center rounded-xl bg-[#0b3d35] px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#086f60]"
          >
            🌀 Enter What-If Mode
          </Link>
        </section>

        {/* MACHINE IDENTITY */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0b3d35] text-3xl text-white shadow-lg">
                ⚙
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Machine Identity
                </p>

                <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
                  Centrifugal Pump P-101
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Industrial centrifugal pump • Model CP-1450
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">Age</p>
                <p className="mt-1 font-bold text-slate-700">4.2 Years</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Operating Hours</p>
                <p className="mt-1 font-bold text-slate-700">18,240</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Last Maintenance</p>
                <p className="mt-1 font-bold text-slate-700">42 Days Ago</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Risk</p>
                <p className="mt-1 font-bold text-amber-600">Moderate</p>
              </div>
            </div>
          </div>
        </section>

        {/* HEALTH + AI SUMMARY */}
        <section className="mb-8 grid gap-6 lg:grid-cols-3">
          {/* HEALTH SCORE */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Machine Health
                </p>

                <h3 className="mt-1 text-xl font-bold text-[#0b3d35]">
                  Overall Score
                </h3>
              </div>

              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                {healthStatus}
              </span>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <div
                className="relative flex h-48 w-48 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#0b8f7a ${
                    healthScore * 3.6
                  }deg, #e5e7eb ${healthScore * 3.6}deg)`,
                }}
              >
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-inner">
                  <span className="text-5xl font-extrabold text-[#0b3d35]">
                    {healthScore}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    / 100
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-sm leading-6 text-slate-500">
              {healthMessage}
            </p>
          </div>

          {/* AI SUMMARY */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-xl">
                    🤖
                  </span>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                      AI Engineering Assistant
                    </p>

                    <h3 className="text-xl font-bold text-[#0b3d35]">
                      Current Condition Analysis
                    </h3>
                  </div>
                </div>
              </div>

              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                Educational Estimate
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm leading-7 text-slate-600">
                The simulated machine is currently operating with a health
                score of{" "}
                <strong className="text-[#0b3d35]">{healthScore}/100</strong>.
                Temperature and vibration are the main parameters that should
                receive additional monitoring.
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-xs font-bold uppercase text-emerald-600">
                  Stable
                </p>
                <p className="mt-2 text-sm font-semibold text-emerald-900">
                  Pressure
                </p>
                <p className="mt-1 text-xs text-emerald-700">7.2 bar</p>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <p className="text-xs font-bold uppercase text-amber-600">
                  Monitor
                </p>
                <p className="mt-2 text-sm font-semibold text-amber-900">
                  Temperature
                </p>
                <p className="mt-1 text-xs text-amber-700">82°C</p>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <p className="text-xs font-bold uppercase text-amber-600">
                  Monitor
                </p>
                <p className="mt-2 text-sm font-semibold text-amber-900">
                  Vibration
                </p>
                <p className="mt-1 text-xs text-amber-700">4.8 mm/s</p>
              </div>
            </div>

            <button
              onClick={() => setShowDetails(!showDetails)}
              className="mt-5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#0b8f7a] hover:text-[#0b6f60]"
            >
              {showDetails ? "Hide Analysis" : "View AI Analysis"}
            </button>

            {showDetails && (
              <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50 p-5">
                <p className="text-sm leading-7 text-slate-600">
                  Based on the simulated inputs, the machine appears to be in
                  a moderate operating state. Increased vibration can be
                  associated with mechanical imbalance, bearing conditions,
                  alignment issues, or other factors. Further engineering
                  investigation would be required before making a real-world
                  maintenance decision.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* PARAMETERS */}
        <section className="mb-8">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0b8f7a]">
              Live Parameters
            </p>

            <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
              Operating Conditions
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {parameters.map((parameter) => (
              <div
                key={parameter.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-xl">
                      {parameter.icon}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-600">
                        {parameter.name}
                      </p>

                      <span
                        className={`text-xs font-semibold ${
                          parameter.status === "Normal"
                            ? "text-emerald-600"
                            : "text-amber-600"
                        }`}
                      >
                        {parameter.status}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-[#0b3d35]">
                      {parameter.value}
                    </span>

                    <span className="ml-1 text-xs text-slate-400">
                      {parameter.unit}
                    </span>
                  </div>
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0b8f7a]"
                    style={{ width: `${parameter.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HEALTH HISTORY */}
        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* SIMPLE CHART */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Historical Trend
                </p>

                <h3 className="mt-1 text-xl font-bold text-[#0b3d35]">
                  Machine Health Timeline
                </h3>
              </div>

              <span className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">
                2023–2026
              </span>
            </div>

            <div className="mt-8">
              <div className="flex h-56 items-end justify-around gap-5 border-b border-l border-slate-200 px-5 pb-2">
                {healthHistory.map((item) => (
                  <div
                    key={item.year}
                    className="flex h-full flex-1 flex-col items-center justify-end"
                  >
                    <span className="mb-2 text-sm font-bold text-[#0b3d35]">
                      {item.health}
                    </span>

                    <div
                      className="w-full max-w-16 rounded-t-xl bg-[#0b8f7a] transition hover:bg-[#086f60]"
                      style={{ height: `${item.health}%` }}
                    />

                    <span className="mt-3 text-xs font-medium text-slate-400">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Investigation Tools
            </p>

            <h3 className="mt-1 text-xl font-bold text-[#0b3d35]">
              Continue Investigation
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Link
                href="/timeline"
                className="group rounded-2xl border border-slate-200 p-5 transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <div className="text-2xl">⏪</div>
                <h4 className="mt-3 font-bold text-slate-700">
                  Explore Past
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Investigate historical events and maintenance.
                </p>
                <span className="mt-3 block text-sm font-semibold text-[#0b8f7a]">
                  Open Timeline →
                </span>
              </Link>

              <Link
                href="/what-if"
                className="group rounded-2xl border border-slate-200 p-5 transition hover:border-sky-200 hover:bg-sky-50"
              >
                <div className="text-2xl">🌀</div>
                <h4 className="mt-3 font-bold text-slate-700">
                  What-If Scenario
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Change one parameter and explore an alternate future.
                </p>
                <span className="mt-3 block text-sm font-semibold text-sky-600">
                  Enter Time Machine →
                </span>
              </Link>

              <Link
                href="/simulator"
                className="group rounded-2xl border border-slate-200 p-5 transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <div className="text-2xl">📊</div>
                <h4 className="mt-3 font-bold text-slate-700">
                  Simulator
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Experiment with operating parameters.
                </p>
                <span className="mt-3 block text-sm font-semibold text-[#0b8f7a]">
                  Open Simulator →
                </span>
              </Link>

              <Link
                href="/reports"
                className="group rounded-2xl border border-slate-200 p-5 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="text-2xl">📄</div>
                <h4 className="mt-3 font-bold text-slate-700">
                  Generate Report
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Create a structured engineering investigation report.
                </p>
                <span className="mt-3 block text-sm font-semibold text-[#0b6f60]">
                  View Reports →
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* MACHINE TIMELINE */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0b8f7a]">
                Machine Memory
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
                Past → Present
              </h3>
            </div>

            <Link
              href="/timeline"
              className="text-sm font-semibold text-[#0b8f7a] hover:underline"
            >
              View Full Timeline →
            </Link>
          </div>

          <div className="relative">
            <div className="absolute left-6 right-6 top-6 hidden h-0.5 bg-slate-200 md:block" />

            <div className="grid gap-8 md:grid-cols-4">
              {timelineEvents.map((event) => (
                <div key={event.year} className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#0b8f7a] text-lg text-white shadow-md">
                    {event.icon}
                  </div>

                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                    {event.year}
                  </p>

                  <h4 className="mt-1 font-bold text-[#0b3d35]">
                    {event.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <span className="text-xl">⚠️</span>

            <div>
              <h4 className="font-bold text-amber-900">
                Simulation & Educational Notice
              </h4>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                All values shown on this demo dashboard are simulated or
                educational estimates. They should not be treated as
                guaranteed machine diagnoses, certified safety assessments, or
                replacements for qualified engineering inspection.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Mechanical Time Machine AI • Engineering Decision Support</p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-[#0b3d35]">NABA ILYAS</span>
          </p>
        </div>
      </footer>
    </main>
  );
}