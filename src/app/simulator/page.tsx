"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type RiskLevel = "Low" | "Moderate" | "High";

export default function SimulatorPage() {
  const [rpm, setRpm] = useState(1450);
  const [load, setLoad] = useState(72);
  const [temperature, setTemperature] = useState(82);
  const [pressure, setPressure] = useState(7.2);

  const [running, setRunning] = useState(false);

  const simulation = useMemo(() => {
    const rpmEffect = Math.abs(rpm - 1450) / 100;
    const loadEffect = Math.max(load - 70, 0) / 10;
    const temperatureEffect = Math.max(
      temperature - 80,
      0
    );

    let health =
      100 -
      rpmEffect * 2 -
      loadEffect * 4 -
      temperatureEffect * 0.45;

    let efficiency =
      94 -
      rpmEffect * 1.5 -
      loadEffect * 2;

    let vibration =
      2.5 +
      rpmEffect * 0.3 +
      loadEffect * 0.5;

    health = Math.max(0, Math.min(100, health));
    efficiency = Math.max(
      0,
      Math.min(100, efficiency)
    );

    vibration = Math.max(
      0,
      Number(vibration.toFixed(1))
    );

    let risk: RiskLevel = "Low";

    if (health < 55 || temperature > 105) {
      risk = "High";
    } else if (
      health < 75 ||
      temperature > 90 ||
      vibration > 5
    ) {
      risk = "Moderate";
    }

    return {
      health: Math.round(health),
      efficiency: Math.round(efficiency),
      vibration,
      risk,
    };
  }, [rpm, load, temperature]);

  function resetSimulation() {
    setRpm(1450);
    setLoad(72);
    setTemperature(82);
    setPressure(7.2);
    setRunning(false);
  }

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

          <div className="hidden items-center gap-6 md:flex">

            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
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
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#0b6f60]"
            >
              Simulator
            </Link>

          </div>

          <Link
            href="/dashboard"
            className="rounded-xl bg-[#0b3d35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#086f60]"
          >
            Dashboard
          </Link>

        </div>

      </nav>

      {/* HEADER */}
      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <div className="mb-4 flex items-center gap-2 text-sm text-slate-400">
            <Link
              href="/"
              className="hover:text-[#0b8f7a]"
            >
              Home
            </Link>

            <span>/</span>

            <span>Simulator</span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                🎛️ Live Engineering Simulator
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-[#092f2a] md:text-5xl">
                Machine Simulator
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                Adjust machine operating conditions and
                observe the simulated effect on health,
                efficiency, vibration and risk.
              </p>

            </div>

            <div className="flex gap-3">

              <button
                type="button"
                onClick={resetSimulation}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-[#0b8f7a]"
              >
                Reset
              </button>

              <button
                type="button"
                onClick={() => setRunning(!running)}
                className={`rounded-xl px-6 py-3 text-sm font-bold text-white transition ${
                  running
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-[#0b3d35] hover:bg-[#086f60]"
                }`}
              >
                {running ? "■ Stop Simulation" : "▶ Start Simulation"}
              </button>

            </div>

          </div>

        </div>

      </section>

      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* STATUS */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div className="flex items-center gap-4">

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${
                  running
                    ? "bg-emerald-100"
                    : "bg-slate-100"
                }`}
              >
                {running ? "🟢" : "⚪"}
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Simulator Status
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  {running
                    ? "Simulation Running"
                    : "Simulation Paused"}
                </h3>

                <p className="text-sm text-slate-500">
                  Centrifugal Pump P-101
                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-3">

              <StatusBadge
                label="Health"
                value={`${simulation.health}%`}
              />

              <StatusBadge
                label="Efficiency"
                value={`${simulation.efficiency}%`}
              />

              <StatusBadge
                label="Risk"
                value={simulation.risk}
              />

            </div>

          </div>

        </section>

        {/* MAIN SIMULATOR */}
        <section className="grid gap-6 lg:grid-cols-5">

          {/* CONTROLS */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-xl">
                🎛️
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Controls
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  Operating Parameters
                </h3>

              </div>

            </div>

            <div className="mt-8 space-y-8">

              {/* RPM */}
              <SliderControl
                label="Rotational Speed"
                value={rpm}
                min={1000}
                max={2200}
                step={10}
                unit="RPM"
                icon="⚙️"
                onChange={setRpm}
              />

              {/* LOAD */}
              <SliderControl
                label="Machine Load"
                value={load}
                min={20}
                max={100}
                step={1}
                unit="%"
                icon="▣"
                onChange={setLoad}
              />

              {/* TEMPERATURE */}
              <SliderControl
                label="Temperature"
                value={temperature}
                min={50}
                max={120}
                step={1}
                unit="°C"
                icon="🌡️"
                onChange={setTemperature}
              />

              {/* PRESSURE */}
              <SliderControl
                label="Pressure"
                value={pressure}
                min={3}
                max={12}
                step={0.1}
                unit="bar"
                icon="◉"
                onChange={setPressure}
              />

            </div>

          </div>

          {/* VISUAL MACHINE */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                  Live Model
                </p>

                <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
                  Centrifugal Pump P-101
                </h3>

              </div>

              <span
                className={`rounded-full px-4 py-2 text-xs font-bold ${
                  simulation.risk === "High"
                    ? "bg-red-100 text-red-700"
                    : simulation.risk === "Moderate"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {simulation.risk} Risk
              </span>

            </div>

            {/* MACHINE GRAPHIC */}
            <div className="relative mt-8 flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-[#0b3d35]">

              <div className="absolute inset-0 opacity-20">
                <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] bg-[size:35px_35px]" />
              </div>

              <div
                className={`relative flex h-44 w-44 items-center justify-center rounded-full border-8 border-sky-300 bg-slate-200 shadow-2xl ${
                  running ? "animate-spin" : ""
                }`}
                style={{
                  animationDuration: "2s",
                }}
              >

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0b3d35] text-4xl text-white">
                  ⚙
                </div>

              </div>

              <div className="absolute bottom-5 left-5 rounded-xl bg-white/10 px-4 py-3 text-white backdrop-blur">

                <p className="text-xs text-slate-300">
                  Rotation
                </p>

                <p className="font-bold">
                  {rpm} RPM
                </p>

              </div>

              <div className="absolute right-5 top-5 rounded-xl bg-white/10 px-4 py-3 text-white backdrop-blur">

                <p className="text-xs text-slate-300">
                  Pressure
                </p>

                <p className="font-bold">
                  {pressure} bar
                </p>

              </div>

            </div>

            {/* METRICS */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <MetricCard
                title="Machine Health"
                value={`${simulation.health}%`}
                icon="❤️"
                progress={simulation.health}
              />

              <MetricCard
                title="Efficiency"
                value={`${simulation.efficiency}%`}
                icon="⚡"
                progress={simulation.efficiency}
              />

              <MetricCard
                title="Vibration"
                value={`${simulation.vibration} mm/s`}
                icon="〰️"
                progress={Math.min(
                  simulation.vibration * 12,
                  100
                )}
              />

              <MetricCard
                title="Temperature"
                value={`${temperature}°C`}
                icon="🌡️"
                progress={Math.min(
                  (temperature / 120) * 100,
                  100
                )}
              />

            </div>

          </div>

        </section>

        {/* ANALYSIS */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-2xl">
                🤖
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Engineering AI
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  Simulation Analysis
                </h3>

              </div>

            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-6">

              {simulation.risk === "Low" && (
                <p className="text-sm leading-7 text-slate-600">
                  The machine is currently operating within
                  a relatively stable simulated range. The
                  calculated health and efficiency remain
                  strong, while vibration is within the
                  simulated acceptable zone.
                </p>
              )}

              {simulation.risk === "Moderate" && (
                <p className="text-sm leading-7 text-slate-600">
                  The current operating conditions indicate
                  a moderate simulated risk. Increased load,
                  temperature, rotational speed or vibration
                  may contribute to accelerated equipment
                  degradation in this model.
                </p>
              )}

              {simulation.risk === "High" && (
                <p className="text-sm leading-7 text-slate-600">
                  The current simulated operating conditions
                  indicate a high-risk state. The model shows
                  reduced health and potentially excessive
                  thermal or vibration conditions. Real
                  equipment should be evaluated using proper
                  engineering measurements.
                </p>
              )}

            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">

              <AnalysisItem
                label="RPM"
                value={`${rpm}`}
                unit="RPM"
              />

              <AnalysisItem
                label="Load"
                value={`${load}`}
                unit="%"
              />

              <AnalysisItem
                label="Pressure"
                value={`${pressure}`}
                unit="bar"
              />

            </div>

          </div>

          {/* RISK */}
          <div className="rounded-3xl bg-[#0b3d35] p-6 text-white shadow-xl">

            <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
              Current State
            </p>

            <h3 className="mt-2 text-3xl font-extrabold">
              {simulation.risk}
            </h3>

            <div className="mt-8">

              <div className="mb-2 flex justify-between text-sm">

                <span className="text-slate-300">
                  Machine Health
                </span>

                <span className="font-bold">
                  {simulation.health}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/10">

                <div
                  className="h-full rounded-full bg-sky-300 transition-all duration-500"
                  style={{
                    width: `${simulation.health}%`,
                  }}
                />

              </div>

            </div>

            <div className="mt-6 space-y-4">

              <WhiteStat
                label="Efficiency"
                value={`${simulation.efficiency}%`}
              />

              <WhiteStat
                label="Vibration"
                value={`${simulation.vibration} mm/s`}
              />

              <WhiteStat
                label="Temperature"
                value={`${temperature}°C`}
              />

              <WhiteStat
                label="Load"
                value={`${load}%`}
              />

            </div>

          </div>

        </section>

        {/* QUICK SCENARIOS */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6">

            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Quick Experiments
            </p>

            <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
              Try Different Conditions
            </h3>

          </div>

          <div className="grid gap-4 md:grid-cols-3">

            <QuickScenario
              title="Normal Operation"
              description="Balanced machine conditions"
              onClick={() => {
                setRpm(1450);
                setLoad(72);
                setTemperature(82);
                setPressure(7.2);
              }}
            />

            <QuickScenario
              title="Heavy Load"
              description="Simulate increased machine stress"
              onClick={() => {
                setRpm(1750);
                setLoad(92);
                setTemperature(98);
                setPressure(8.5);
              }}
            />

            <QuickScenario
              title="Extreme Condition"
              description="Explore a high-risk scenario"
              onClick={() => {
                setRpm(2100);
                setLoad(100);
                setTemperature(112);
                setPressure(10);
              }}
            />

          </div>

        </section>

        {/* NOTICE */}
        <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">

          <div className="flex gap-3">

            <span className="text-xl">
              ⚠️
            </span>

            <div>

              <h4 className="font-bold text-amber-900">
                Simulation Notice
              </h4>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                This simulator is an educational engineering
                model. Its results are simulated estimates and
                should not be used as a replacement for real
                equipment measurements, maintenance procedures
                or qualified engineering assessment.
              </p>

            </div>

          </div>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            Mechanical Time Machine AI • Simulator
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

/* =========================================================
   SLIDER CONTROL
========================================================= */

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  unit,
  icon,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  icon: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <span className="text-lg">
            {icon}
          </span>

          <span className="text-sm font-bold text-slate-600">
            {label}
          </span>

        </div>

        <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-sm font-bold text-[#0b3d35]">
          {value} {unit}
        </span>

      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#0b8f7a]"
      />

      <div className="mt-2 flex justify-between text-xs text-slate-400">

        <span>
          {min} {unit}
        </span>

        <span>
          {max} {unit}
        </span>

      </div>

    </div>
  );
}

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">

      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-extrabold text-[#0b3d35]">
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   METRIC CARD
========================================================= */

function MetricCard({
  title,
  value,
  icon,
  progress,
}: {
  title: string;
  value: string;
  icon: string;
  progress: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-4">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <span className="text-lg">
            {icon}
          </span>

          <span className="text-xs font-semibold text-slate-500">
            {title}
          </span>

        </div>

        <span className="font-extrabold text-[#0b3d35]">
          {value}
        </span>

      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">

        <div
          className="h-full rounded-full bg-[#0b8f7a] transition-all duration-500"
          style={{
            width: `${Math.max(
              0,
              Math.min(100, progress)
            )}%`,
          }}
        />

      </div>

    </div>
  );
}

/* =========================================================
   ANALYSIS ITEM
========================================================= */

function AnalysisItem({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-4">

      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-xl font-extrabold text-[#0b3d35]">
        {value}
        <span className="ml-1 text-xs font-semibold text-slate-400">
          {unit}
        </span>
      </p>

    </div>
  );
}

/* =========================================================
   WHITE STAT
========================================================= */

function WhiteStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-3">

      <span className="text-sm text-slate-300">
        {label}
      </span>

      <span className="font-bold text-white">
        {value}
      </span>

    </div>
  );
}

/* =========================================================
   QUICK SCENARIO
========================================================= */

function QuickScenario({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#0b8f7a] hover:shadow-md"
    >

      <div className="flex items-center justify-between">

        <h4 className="font-bold text-[#0b3d35]">
          {title}
        </h4>

        <span className="text-[#0b8f7a]">
          →
        </span>

      </div>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {description}
      </p>

    </button>
  );
}