"use client";

import Link from "next/link";

type Machine = {
  name: string;
  type: string;
  icon: string;
  description: string;
  parameters: string[];
  status: string;
};

const machines: Machine[] = [
  {
    name: "Centrifugal Pump",
    type: "Fluid Machinery",
    icon: "💧",
    description:
      "A rotating machine used to transfer fluids by converting rotational energy into fluid pressure.",
    parameters: [
      "RPM",
      "Pressure",
      "Flow Rate",
      "Temperature",
      "Vibration",
    ],
    status: "Simulation Ready",
  },
  {
    name: "Industrial Motor",
    type: "Rotating Machinery",
    icon: "⚡",
    description:
      "An electric machine that converts electrical energy into mechanical rotational motion.",
    parameters: [
      "RPM",
      "Load",
      "Temperature",
      "Current",
      "Vibration",
    ],
    status: "Simulation Ready",
  },
  {
    name: "Gearbox",
    type: "Power Transmission",
    icon: "⚙️",
    description:
      "A mechanical transmission system used to control speed, torque, and rotational direction.",
    parameters: [
      "Input RPM",
      "Output RPM",
      "Torque",
      "Temperature",
      "Vibration",
    ],
    status: "Analysis Ready",
  },
  {
    name: "Compressor",
    type: "Fluid Machinery",
    icon: "🔧",
    description:
      "A machine that increases the pressure of a gas by reducing its volume.",
    parameters: [
      "Pressure",
      "RPM",
      "Temperature",
      "Flow",
      "Vibration",
    ],
    status: "Analysis Ready",
  },
];

export default function MachinesPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f8] text-slate-900">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0b3d35] text-xl text-white shadow-lg">
              ⚙
            </div>

            <div>
              <h1 className="text-lg font-bold text-[#0b3d35]">
                Mechanical Time Machine
              </h1>

              <p className="text-xs text-slate-400">
                AI Engineering Platform
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-5 md:flex">

            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              Dashboard
            </Link>

            <Link
              href="/machines"
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#0b6f60]"
            >
              Machines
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

            <Link
              href="/chatbot"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              AI Assistant
            </Link>

          </div>

          <Link
            href="/simulator"
            className="rounded-xl bg-[#0b3d35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#086f60]"
          >
            Simulator
          </Link>

        </div>
      </nav>

      {/* HERO */}
      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-12">

          <div className="mb-5 flex items-center gap-2 text-sm text-slate-400">
            <Link
              href="/"
              className="hover:text-[#0b8f7a]"
            >
              Home
            </Link>

            <span>/</span>

            <span>Machines</span>
          </div>

          <div className="max-w-3xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              ⚙️ Engineering Machine Library
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-[#092f2a] md:text-5xl">
              Explore Machines
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-500 md:text-lg">
              Explore mechanical machines, their operating
              parameters, and simulated engineering behavior
              inside the Mechanical Time Machine platform.
            </p>

          </div>

        </div>

      </section>

      {/* MACHINE CARDS */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Machine Database
            </p>

            <h3 className="mt-2 text-2xl font-extrabold text-[#0b3d35]">
              Available Machines
            </h3>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
            {machines.length} Machines Available
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {machines.map((machine) => (

            <article
              key={machine.name}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
            >

              {/* TOP */}
              <div className="flex items-start justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl transition group-hover:bg-emerald-100">
                    {machine.icon}
                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {machine.type}
                    </p>

                    <h4 className="mt-1 text-xl font-extrabold text-[#0b3d35]">
                      {machine.name}
                    </h4>

                  </div>

                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  ● Ready
                </span>

              </div>

              {/* DESCRIPTION */}
              <p className="mt-6 text-sm leading-7 text-slate-500">
                {machine.description}
              </p>

              {/* PARAMETERS */}
              <div className="mt-6">

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                  Key Parameters
                </p>

                <div className="flex flex-wrap gap-2">

                  {machine.parameters.map((parameter) => (

                    <span
                      key={parameter}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600"
                    >
                      {parameter}
                    </span>

                  ))}

                </div>

              </div>

              {/* FOOTER */}
              <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">

                <span className="text-xs font-semibold text-slate-400">
                  {machine.status}
                </span>

                <Link
                  href="/simulator"
                  className="rounded-xl bg-[#0b3d35] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#086f60]"
                >
                  Simulate →
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* AI SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-12">

        <div className="overflow-hidden rounded-3xl bg-[#0b3d35] p-8 text-white md:p-10">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="max-w-2xl">

              <div className="mb-3 text-sm font-bold text-emerald-300">
                🤖 AI ENGINEERING ASSISTANT
              </div>

              <h3 className="text-2xl font-extrabold md:text-3xl">
                Have a question about a machine?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Ask the Mechanical Time Machine AI about
                vibration, RPM, load, temperature, pressure,
                efficiency, maintenance, and machine behavior.
              </p>

            </div>

            <Link
              href="/chatbot"
              className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0b3d35] transition hover:bg-emerald-50"
            >
              Ask AI →
            </Link>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            Mechanical Time Machine • Machine Library
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-[#0b3d35]">
              NABA ILYAS
            </span>
          </p>

        </div>

      </footer>

    </main>
  );
}