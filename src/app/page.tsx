"use client";

import Link from "next/link";

const features = [
  {
    icon: "⏪",
    title: "Past Mode",
    description:
      "Explore maintenance events, failures, repairs and historical machine performance.",
    href: "/timeline",
  },
  {
    icon: "🟢",
    title: "Present Mode",
    description:
      "Understand current machine health, temperature, pressure, RPM, vibration and efficiency.",
    href: "/dashboard",
  },
  {
    icon: "🔮",
    title: "Future Mode",
    description:
      "Explore possible future machine conditions using simulated engineering scenarios.",
    href: "/timeline",
  },
  {
    icon: "🌀",
    title: "What-If Time Travel",
    description:
      "Change one machine parameter and compare an alternate mechanical future.",
    href: "/what-if",
  },
];

const stats = [
  { value: "78", label: "Machine Health" },
  { value: "84%", label: "Efficiency" },
  { value: "1450", label: "RPM" },
  { value: "7.2", label: "Pressure bar" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f8fa] text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b3d35] text-xl text-white shadow-lg">
              ⚙
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#0b3d35]">
                Mechanical Time Machine
              </h1>
              <p className="text-xs text-slate-500">AI Engineering Platform</p>
            </div>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 transition hover:text-[#0b8f7a]"
            >
              Dashboard
            </Link>

            <Link
              href="/machines"
              className="text-sm font-medium text-slate-600 transition hover:text-[#0b8f7a]"
            >
              Machines
            </Link>

            <Link
              href="/timeline"
              className="text-sm font-medium text-slate-600 transition hover:text-[#0b8f7a]"
            >
              Timeline
            </Link>

            <Link
              href="/what-if"
              className="text-sm font-medium text-slate-600 transition hover:text-[#0b8f7a]"
            >
              What-If
            </Link>

            <Link
              href="/simulator"
              className="text-sm font-medium text-slate-600 transition hover:text-[#0b8f7a]"
            >
              Simulator
            </Link>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl bg-[#0b3d35] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#086f60]"
          >
            Open Dashboard
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-[#0b6f60] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AI-Powered Mechanical Engineering
            </div>

            <h2 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-[#092f2a] md:text-6xl">
              Mechanical
              <span className="block text-[#0b8f7a]">Time Machine AI</span>
            </h2>

            <p className="mt-6 max-w-2xl text-xl font-medium leading-8 text-slate-600">
              See Your Machine&apos;s Past. Understand Its Present. Explore
              Its Future.
            </p>

            <p className="mt-5 max-w-xl leading-7 text-slate-500">
              An AI-powered mechanical engineering platform that transforms
              machine history and operating data into an interactive timeline
              and explores possible future scenarios.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/what-if"
                className="rounded-xl bg-[#0b3d35] px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#086f60]"
              >
                🌀 Start Time Travel
              </Link>

              <Link
                href="/machines/101"
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:border-[#0b8f7a] hover:text-[#0b6f60]"
              >
                Explore Demo Machine
              </Link>
            </div>
          </div>

          {/* TIME MACHINE VISUAL */}
          <div className="relative">
            <div className="rounded-3xl border border-white bg-white/80 p-6 shadow-2xl backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Machine Timeline
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0b3d35]">
                    Centrifugal Pump P-101
                  </h3>
                </div>

                <div className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
                  HEALTH 78
                </div>
              </div>

              <div className="relative py-8">
                <div className="absolute left-5 right-5 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-200" />

                <div className="relative grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-slate-100 text-2xl shadow-lg">
                      ⏪
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-700">
                      PAST
                    </p>
                    <p className="text-xs text-slate-400">2023–2025</p>
                  </div>

                  <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#0b8f7a] text-2xl text-white shadow-xl">
                      ●
                    </div>
                    <p className="mt-3 text-sm font-bold text-[#0b6f60]">
                      PRESENT
                    </p>
                    <p className="text-xs text-slate-400">2026</p>
                  </div>

                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-sky-100 text-2xl shadow-lg">
                      🔮
                    </div>
                    <p className="mt-3 text-sm font-bold text-slate-700">
                      FUTURE
                    </p>
                    <p className="text-xs text-slate-400">Simulation</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                    🌀
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      What-If Mode
                    </p>
                    <p className="text-xs text-slate-500">
                      Explore alternate mechanical futures
                    </p>
                  </div>

                  <span className="ml-auto text-sky-600">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MACHINE STATS */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-slate-200 px-5 py-3 text-center md:border-r last:border-r-0"
            >
              <p className="text-3xl font-extrabold text-[#0b3d35]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MODES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#0b8f7a]">
            One Machine. Four Perspectives.
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#092f2a]">
            Travel Through Mechanical Time
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Investigate what happened, understand what is happening, explore
            what could happen, and test alternate possibilities.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-2xl transition group-hover:bg-emerald-50">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#0b3d35]">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>

              <div className="mt-5 text-sm font-semibold text-[#0b8f7a]">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHAT-IF FEATURE */}
      <section className="bg-[#0b3d35]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-sky-300">
              The Core Experience
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-white md:text-5xl">
              What If You Changed
              <span className="block text-sky-300">One Thing?</span>
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-slate-300">
              Change RPM, load, temperature, pressure, cooling efficiency or
              maintenance timing and explore an alternate timeline.
            </p>

            <Link
              href="/what-if"
              className="mt-8 inline-flex rounded-xl bg-white px-7 py-3.5 font-bold text-[#0b3d35] shadow-xl transition hover:-translate-y-1"
            >
              Enter What-If Mode →
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-xs text-slate-400">ORIGINAL</p>
                <p className="mt-3 text-3xl font-bold text-white">1450</p>
                <p className="text-sm text-slate-400">RPM</p>
                <div className="mt-4 text-emerald-300">Health 82%</div>
              </div>

              <div className="rounded-2xl bg-sky-400/10 p-5">
                <p className="text-xs text-sky-300">WHAT-IF</p>
                <p className="mt-3 text-3xl font-bold text-white">1740</p>
                <p className="text-sm text-slate-400">RPM +20%</p>
                <div className="mt-4 text-amber-300">Health 68%</div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white/10 p-5">
              <p className="text-sm font-semibold text-white">
                AI Scenario Explanation
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Increased rotational speed may increase estimated vibration,
                power requirement and mechanical wear risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex gap-4">
            <div className="text-2xl">⚠️</div>

            <div>
              <h3 className="font-bold text-amber-900">
                Educational Engineering Decision Support
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-800">
                Machine health values and future scenarios are simulated or
                estimated unless connected to validated models and real
                measurements. They are not certified safety assessments or
                guaranteed engineering predictions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Mechanical Time Machine AI. Educational Engineering
            Platform.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-[#0b3d35]">NABA ILYAS</span>
          </p>
        </div>
      </footer>
    </main>
  );
}