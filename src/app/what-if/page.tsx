"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type ParameterType =
  | "rpm"
  | "load"
  | "temperature"
  | "pressure"
  | "flow";

type ScenarioResult = {
  health: number;
  efficiency: number;
  vibration: number;
  temperature: number;
  risk: "Low" | "Moderate" | "High";
};

const BASE_VALUES: Record<ParameterType, number> = {
  rpm: 1450,
  load: 72,
  temperature: 82,
  pressure: 7.2,
  flow: 86,
};

const PARAMETER_OPTIONS: Record<
  ParameterType,
  {
    label: string;
    min: number;
    max: number;
    step: number;
    unit: string;
    icon: string;
  }
> = {
  rpm: {
    label: "RPM",
    min: 1000,
    max: 2200,
    step: 10,
    unit: "RPM",
    icon: "⚙️",
  },
  load: {
    label: "Load",
    min: 20,
    max: 100,
    step: 1,
    unit: "%",
    icon: "▣",
  },
  temperature: {
    label: "Temperature",
    min: 50,
    max: 120,
    step: 1,
    unit: "°C",
    icon: "🌡️",
  },
  pressure: {
    label: "Pressure",
    min: 3,
    max: 12,
    step: 0.1,
    unit: "bar",
    icon: "◉",
  },
  flow: {
    label: "Flow Rate",
    min: 40,
    max: 120,
    step: 1,
    unit: "m³/h",
    icon: "↝",
  },
};

const PARAMETER_DEFAULTS: Record<ParameterType, number> = {
  rpm: 1740,
  load: 85,
  temperature: 95,
  pressure: 8.5,
  flow: 70,
};

export default function WhatIfPage() {
  const [parameter, setParameter] = useState<ParameterType>("rpm");
  const [value, setValue] = useState<number>(1740);
  const [duration, setDuration] = useState<number>(6);
  const [scenarioCreated, setScenarioCreated] = useState<boolean>(false);

  const parameterInfo = PARAMETER_OPTIONS[parameter];

  const original: ScenarioResult = {
    health: 82,
    efficiency: 84,
    vibration: 4.2,
    temperature: 82,
    risk: "Low",
  };

  const whatIf = useMemo<ScenarioResult>(() => {
    let health = 82;
    let efficiency = 84;
    let vibration = 4.2;
    let temperature = 82;

    if (parameter === "rpm") {
      const increase =
        ((value - BASE_VALUES.rpm) / BASE_VALUES.rpm) * 100;

      health -= increase * 0.7;
      efficiency -= increase * 0.3;
      vibration += increase * 0.07;
      temperature += increase * 0.12;
    }

    if (parameter === "load") {
      const increase = value - BASE_VALUES.load;

      health -= increase * 0.35;
      efficiency -= increase * 0.12;
      vibration += increase * 0.025;
      temperature += increase * 0.15;
    }

    if (parameter === "temperature") {
      const increase = value - BASE_VALUES.temperature;

      health -= increase * 0.4;
      efficiency -= increase * 0.15;
      vibration += increase * 0.015;
      temperature = value;
    }

    if (parameter === "pressure") {
      const difference = Math.abs(
        value - BASE_VALUES.pressure
      );

      health -= difference * 3;
      efficiency -= difference * 1.5;
      vibration += difference * 0.25;
    }

    if (parameter === "flow") {
      const difference = Math.abs(
        value - BASE_VALUES.flow
      );

      health -= difference * 0.25;
      efficiency -= difference * 0.2;
      vibration += difference * 0.03;
    }

    const durationEffect = Math.max(duration - 3, 0);

    health -= durationEffect * 0.8;
    vibration += durationEffect * 0.08;

    health = Math.max(0, Math.min(100, Math.round(health)));
    efficiency = Math.max(
      0,
      Math.min(100, Math.round(efficiency))
    );

    vibration = Math.max(
      0,
      Number(vibration.toFixed(1))
    );

    temperature = Math.max(
      0,
      Number(temperature.toFixed(1))
    );

    let risk: ScenarioResult["risk"] = "Low";

    if (health < 55) {
      risk = "High";
    } else if (health < 72) {
      risk = "Moderate";
    }

    return {
      health,
      efficiency,
      vibration,
      temperature,
      risk,
    };
  }, [parameter, value, duration]);

  const healthDifference =
    whatIf.health - original.health;

  const efficiencyDifference =
    whatIf.efficiency - original.efficiency;

  const vibrationDifference =
    whatIf.vibration - original.vibration;

  function handleParameterChange(
    newParameter: ParameterType
  ) {
    setParameter(newParameter);
    setValue(PARAMETER_DEFAULTS[newParameter]);
    setScenarioCreated(false);
  }

  function resetScenario() {
    setParameter("rpm");
    setValue(1740);
    setDuration(6);
    setScenarioCreated(false);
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
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#0b6f60]"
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

          <div className="mb-3 flex items-center gap-2 text-sm text-slate-400">
            <Link
              href="/"
              className="hover:text-[#0b8f7a]"
            >
              Home
            </Link>

            <span>/</span>

            <span>What-If Time Travel</span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                🌀 Alternate Future Engine
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-[#092f2a] md:text-5xl">
                What-If Time Travel
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                Change one machine parameter and explore how
                the simulated future could differ from the
                original operating path.
              </p>

            </div>

            <button
              onClick={resetScenario}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-[#0b8f7a] hover:text-[#0b6f60]"
            >
              Reset Scenario
            </button>

          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-8">

        {/* MACHINE */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b3d35] text-2xl text-white">
                ⚙
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Selected Machine
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  Centrifugal Pump P-101
                </h3>

                <p className="text-sm text-slate-500">
                  Current health: 82% • Current RPM: 1450
                </p>

              </div>

            </div>

            <div className="rounded-2xl bg-emerald-50 px-5 py-4">

              <p className="text-xs font-bold uppercase text-emerald-600">
                Original Timeline
              </p>

              <p className="mt-1 font-bold text-emerald-900">
                Normal Operation
              </p>

            </div>

          </div>

        </section>

        {/* SCENARIO BUILDER */}
        <section className="mb-8 grid gap-6 lg:grid-cols-5">

          {/* SELECT PARAMETER */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-xl">
                🌀
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Step 1
                </p>

                <h3 className="text-xl font-bold text-[#0b3d35]">
                  Change One Thing
                </h3>

              </div>

            </div>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              Select one operating parameter to create
              a controlled educational scenario.
            </p>

            <div className="mt-6 space-y-3">

              {(Object.keys(PARAMETER_OPTIONS) as ParameterType[]).map(
                (item) => {
                  const info = PARAMETER_OPTIONS[item];

                  const active = parameter === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        handleParameterChange(item)
                      }
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-[#0b8f7a] bg-emerald-50"
                          : "border-slate-200 hover:border-emerald-200"
                      }`}
                    >

                      <span className="text-xl">
                        {info.icon}
                      </span>

                      <span
                        className={`text-sm font-semibold ${
                          active
                            ? "text-[#0b6f60]"
                            : "text-slate-600"
                        }`}
                      >
                        {info.label}
                      </span>

                      {active && (
                        <span className="ml-auto rounded-full bg-[#0b8f7a] px-2 py-1 text-[10px] font-bold text-white">
                          SELECTED
                        </span>
                      )}

                    </button>
                  );
                }
              )}

            </div>

          </div>

          {/* SLIDER */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Step 2
                </p>

                <h3 className="mt-1 text-xl font-bold text-[#0b3d35]">
                  Modify {parameterInfo.label}
                </h3>

              </div>

              <div className="rounded-xl bg-slate-50 px-4 py-3 text-right">

                <p className="text-xs text-slate-400">
                  Current
                </p>

                <p className="font-bold text-slate-700">
                  {BASE_VALUES[parameter]}{" "}
                  {parameterInfo.unit}
                </p>

              </div>

            </div>

            <div className="mt-10">

              <p className="text-sm text-slate-500">
                New simulated value
              </p>

              <p className="mt-1 text-4xl font-extrabold text-[#0b3d35]">

                {value}

                <span className="ml-2 text-base font-semibold text-slate-400">
                  {parameterInfo.unit}
                </span>

              </p>

              <input
                type="range"
                min={parameterInfo.min}
                max={parameterInfo.max}
                step={parameterInfo.step}
                value={value}
                onChange={(event) => {
                  setValue(Number(event.target.value));
                  setScenarioCreated(false);
                }}
                className="mt-8 h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#0b8f7a]"
              />

              <div className="mt-2 flex justify-between text-xs text-slate-400">

                <span>
                  {parameterInfo.min}{" "}
                  {parameterInfo.unit}
                </span>

                <span>
                  {parameterInfo.max}{" "}
                  {parameterInfo.unit}
                </span>

              </div>

            </div>

            {/* DURATION */}
            <div className="mt-8 border-t border-slate-100 pt-6">

              <label className="text-sm font-semibold text-slate-600">
                Scenario Duration
              </label>

              <div className="mt-3 flex flex-wrap gap-3">

                {[3, 6, 9, 12].map((months) => (

                  <button
                    key={months}
                    type="button"
                    onClick={() => {
                      setDuration(months);
                      setScenarioCreated(false);
                    }}
                    className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                      duration === months
                        ? "bg-[#0b3d35] text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#0b8f7a]"
                    }`}
                  >
                    {months} Months
                  </button>

                ))}

              </div>

            </div>

            <button
              type="button"
              onClick={() => setScenarioCreated(true)}
              className="mt-8 w-full rounded-xl bg-[#0b3d35] px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#086f60]"
            >
              🌀 Create Alternate Timeline
            </button>

            {scenarioCreated && (
              <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-700">
                ✓ Alternate timeline successfully created
              </div>
            )}

          </div>

        </section>

        {/* FUTURE TIMELINES */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-8 text-center">

            <p className="text-xs font-bold uppercase tracking-widest text-[#0b8f7a]">
              Step 3
            </p>

            <h3 className="mt-2 text-2xl font-extrabold text-[#0b3d35]">
              Branch Into Another Future
            </h3>

            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Compare the original machine path with the
              alternate simulated timeline.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* ORIGINAL */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-xl">
                  🟢
                </div>

                <div>

                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                    Future A
                  </p>

                  <h4 className="text-xl font-extrabold text-emerald-900">
                    Original Timeline
                  </h4>

                </div>

              </div>

              <div className="mt-8 space-y-5">

                <TimelinePoint
                  title="Present"
                  description="Normal operating conditions"
                  health={82}
                />

                <TimelinePoint
                  title="3 Months"
                  description="Routine operation"
                  health={81}
                />

                <TimelinePoint
                  title="6 Months"
                  description="Normal maintenance cycle"
                  health={79}
                />

                <TimelinePoint
                  title="12 Months"
                  description="Expected gradual wear"
                  health={76}
                />

              </div>

            </div>

            {/* WHAT IF */}
            <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-xl">
                  🌀
                </div>

                <div>

                  <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                    Future B
                  </p>

                  <h4 className="text-xl font-extrabold text-sky-900">
                    What-If Timeline
                  </h4>

                </div>

              </div>

              <div className="mt-8 space-y-5">

                <TimelinePoint
                  title="Present"
                  description="Scenario starts here"
                  health={82}
                />

                <TimelinePoint
                  title="3 Months"
                  description={`${parameterInfo.label} changed`}
                  health={Math.min(
                    100,
                    whatIf.health + 4
                  )}
                />

                <TimelinePoint
                  title="6 Months"
                  description={`${value} ${parameterInfo.unit} continues`}
                  health={whatIf.health}
                />

                <TimelinePoint
                  title="12 Months"
                  description="Extended simulated effect"
                  health={Math.max(
                    0,
                    whatIf.health - 5
                  )}
                />

              </div>

            </div>

          </div>

        </section>

        {/* COMPARISON */}
        <section className="mb-8">

          <div className="mb-5">

            <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Future Comparison
            </p>

            <h3 className="mt-1 text-2xl font-extrabold text-[#0b3d35]">
              Original vs What-If
            </h3>

          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-5">

              <div className="font-bold text-slate-500">
                Parameter
              </div>

              <div className="text-center font-bold text-emerald-700">
                Future A
              </div>

              <div className="text-center font-bold text-sky-700">
                Future B
              </div>

            </div>

            <ComparisonRow
              label="Health"
              original={`${original.health}%`}
              scenario={`${whatIf.health}%`}
              difference={healthDifference}
            />

            <ComparisonRow
              label="Efficiency"
              original={`${original.efficiency}%`}
              scenario={`${whatIf.efficiency}%`}
              difference={efficiencyDifference}
            />

            <ComparisonRow
              label="Vibration"
              original={`${original.vibration} mm/s`}
              scenario={`${whatIf.vibration} mm/s`}
              difference={vibrationDifference}
            />

            <ComparisonRow
              label="Temperature"
              original={`${original.temperature}°C`}
              scenario={`${whatIf.temperature}°C`}
              difference={
                whatIf.temperature -
                original.temperature
              }
            />

            <div className="grid grid-cols-3 border-t border-slate-100 p-5">

              <div className="font-semibold text-slate-600">
                Risk
              </div>

              <div className="text-center">

                <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-700">
                  {original.risk}
                </span>

              </div>

              <div className="text-center">

                <span
                  className={`rounded-full px-4 py-2 text-xs font-bold ${
                    whatIf.risk === "High"
                      ? "bg-red-100 text-red-700"
                      : whatIf.risk === "Moderate"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {whatIf.risk}
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* AI ANALYSIS */}
        <section className="mb-8 grid gap-6 lg:grid-cols-3">

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-2xl">
                🤖
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  AI Scenario Explanation
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  Why Did The Timeline Change?
                </h3>

              </div>

            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-6">

              {parameter === "rpm" && (
                <p className="text-sm leading-7 text-slate-600">
                  Increasing RPM from{" "}
                  <strong>
                    {BASE_VALUES.rpm} RPM
                  </strong>{" "}
                  to{" "}
                  <strong>
                    {value} RPM
                  </strong>{" "}
                  represents a higher rotational operating
                  condition. In this educational simulation,
                  the estimated vibration and temperature
                  increase while simulated health and
                  efficiency decrease.
                </p>
              )}

              {parameter === "load" && (
                <p className="text-sm leading-7 text-slate-600">
                  Increasing machine load changes the
                  simulated operating stress. Higher load
                  is represented by increased estimated
                  vibration and temperature and reduced
                  simulated health.
                </p>
              )}

              {parameter === "temperature" && (
                <p className="text-sm leading-7 text-slate-600">
                  Increasing temperature from{" "}
                  <strong>
                    {BASE_VALUES.temperature}°C
                  </strong>{" "}
                  to{" "}
                  <strong>{value}°C</strong>{" "}
                  creates a simulated thermal stress
                  scenario.
                </p>
              )}

              {parameter === "pressure" && (
                <p className="text-sm leading-7 text-slate-600">
                  Changing pressure away from the current
                  operating value creates a simulated
                  deviation from the baseline condition.
                </p>
              )}

              {parameter === "flow" && (
                <p className="text-sm leading-7 text-slate-600">
                  Changing flow rate away from the baseline
                  condition can alter the simulated
                  operating balance of the pump.
                </p>
              )}

            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">

              <ImpactCard
                title="Health"
                value={`${whatIf.health}%`}
                change={healthDifference}
              />

              <ImpactCard
                title="Efficiency"
                value={`${whatIf.efficiency}%`}
                change={efficiencyDifference}
              />

              <ImpactCard
                title="Vibration"
                value={`${whatIf.vibration} mm/s`}
                change={vibrationDifference}
              />

            </div>

          </div>

          {/* SUMMARY */}
          <div className="rounded-3xl bg-[#0b3d35] p-6 text-white shadow-xl">

            <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
              Scenario Summary
            </p>

            <h3 className="mt-2 text-2xl font-extrabold">
              {parameterInfo.label} Changed
            </h3>

            <div className="mt-8 space-y-5">

              <SummaryItem
                label="Original"
                value={`${BASE_VALUES[parameter]} ${parameterInfo.unit}`}
              />

              <SummaryItem
                label="New Value"
                value={`${value} ${parameterInfo.unit}`}
              />

              <SummaryItem
                label="Duration"
                value={`${duration} Months`}
              />

              <SummaryItem
                label="Estimated Risk"
                value={whatIf.risk}
              />

            </div>

            <button
              type="button"
              onClick={() => setScenarioCreated(true)}
              className="mt-8 w-full rounded-xl bg-white px-5 py-3 font-bold text-[#0b3d35] transition hover:bg-sky-50"
            >
              {scenarioCreated
                ? "✓ Scenario Updated"
                : "Apply Scenario"}
            </button>

          </div>

        </section>

        {/* CHATBOT PREVIEW */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                🤖
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                  Time Travel Assistant
                </p>

                <h3 className="text-xl font-extrabold text-[#0b3d35]">
                  Ask Why The Timeline Changed
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Scenario-aware engineering assistant.
                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-300"
              >
                Why did health decrease?
              </button>

              <button
                type="button"
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-300"
              >
                What should I monitor?
              </button>

              <button
                type="button"
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-300"
              >
                What if I reset it?
              </button>

            </div>

          </div>

        </section>

        {/* DISCLAIMER */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">

          <div className="flex gap-3">

            <span className="text-xl">
              ⚠️
            </span>

            <div>

              <h4 className="font-bold text-amber-900">
                Simulation & Educational Notice
              </h4>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                The results on this page are simulated
                educational estimates. They are not
                validated physics predictions or certified
                engineering assessments. Real industrial
                equipment should be evaluated using
                appropriate measurements and qualified
                engineering procedures.
              </p>

            </div>

          </div>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            Mechanical Time Machine AI • What-If Engine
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
   TIMELINE COMPONENT
========================================================= */

function TimelinePoint({
  title,
  description,
  health,
}: {
  title: string;
  description: string;
  health: number;
}) {
  return (
    <div className="flex items-center gap-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0b3d35] shadow-sm">
        →
      </div>

      <div className="flex-1">

        <div className="flex items-center justify-between gap-3">

          <div>

            <p className="font-bold text-slate-700">
              {title}
            </p>

            <p className="text-xs text-slate-500">
              {description}
            </p>

          </div>

          <span className="text-sm font-extrabold text-[#0b3d35]">
            {health}%
          </span>

        </div>

        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">

          <div
            className="h-full rounded-full bg-[#0b8f7a]"
            style={{
              width: `${health}%`,
            }}
          />

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   COMPARISON COMPONENT
========================================================= */

function ComparisonRow({
  label,
  original,
  scenario,
  difference,
}: {
  label: string;
  original: string;
  scenario: string;
  difference: number;
}) {
  return (
    <div className="grid grid-cols-3 border-b border-slate-100 p-5 last:border-b-0">

      <div className="font-semibold text-slate-600">
        {label}
      </div>

      <div className="text-center font-bold text-emerald-700">
        {original}
      </div>

      <div className="text-center">

        <span className="font-bold text-sky-700">
          {scenario}
        </span>

        <span
          className={`ml-2 text-xs font-semibold ${
            difference > 0
              ? "text-red-500"
              : difference < 0
                ? "text-emerald-600"
                : "text-slate-400"
          }`}
        >
          {difference > 0 ? "+" : ""}
          {Number.isInteger(difference)
            ? difference
            : difference.toFixed(1)}
        </span>

      </div>

    </div>
  );
}

/* =========================================================
   IMPACT CARD
========================================================= */

function ImpactCard({
  title,
  value,
  change,
}: {
  title: string;
  value: string;
  change: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">

      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </p>

      <p className="mt-2 text-xl font-extrabold text-[#0b3d35]">
        {value}
      </p>

      <p
        className={`mt-1 text-xs font-bold ${
          change > 0
            ? "text-red-500"
            : change < 0
              ? "text-emerald-600"
              : "text-slate-400"
        }`}
      >
        {change > 0 ? "+" : ""}
        {Number.isInteger(change)
          ? change
          : change.toFixed(1)}
      </p>

    </div>
  );
}

/* =========================================================
   SUMMARY ITEM
========================================================= */

function SummaryItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-4">

      <span className="text-sm text-slate-300">
        {label}
      </span>

      <span className="font-bold text-white">
        {value}
      </span>

    </div>
  );
}