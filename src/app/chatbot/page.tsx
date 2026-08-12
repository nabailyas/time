"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

const quickQuestions = [
  "Why is machine health decreasing?",
  "What causes high vibration?",
  "What happens if RPM increases?",
  "How can I improve machine efficiency?",
];

function generateResponse(question: string): string {
  const q = question.toLowerCase();

  if (
    q.includes("vibration") ||
    q.includes("vibrate")
  ) {
    return "High vibration can be associated with imbalance, misalignment, bearing problems, looseness, or changing operating conditions. In the Mechanical Time Machine simulation, vibration is treated as an important machine-health indicator. Check RPM, load, temperature, and bearing condition together rather than relying on vibration alone.";
  }

  if (
    q.includes("rpm") ||
    q.includes("speed")
  ) {
    return "Increasing RPM can increase rotational stress and may raise vibration and temperature in the simulation. The effect depends on the machine design and operating range. Try changing RPM in the Simulator to observe the simulated health and efficiency response.";
  }

  if (
    q.includes("temperature") ||
    q.includes("hot") ||
    q.includes("heat")
  ) {
    return "Increasing temperature can indicate additional thermal stress in the simulation. Possible engineering causes can include excessive load, friction, inadequate cooling, lubrication problems, or abnormal operating conditions. Always compare temperature with load, RPM, and vibration.";
  }

  if (
    q.includes("efficiency") ||
    q.includes("efficient")
  ) {
    return "Machine efficiency can be affected by operating load, rotational speed, pressure, friction, leakage, and equipment condition. In this platform, efficiency is a simulated value designed to help you understand how changing operating conditions can affect machine performance.";
  }

  if (
    q.includes("health") ||
    q.includes("condition")
  ) {
    return "Machine health in the simulator is a calculated educational indicator. It combines simulated effects from operating parameters such as RPM, load, temperature, and vibration. A lower health score means the simulated operating condition is becoming less favorable.";
  }

  if (
    q.includes("load") ||
    q.includes("stress")
  ) {
    return "Increasing machine load generally increases operating stress. In the simulator, higher load can reduce the calculated health and efficiency while increasing vibration. Try the Heavy Load scenario to see the effect.";
  }

  if (
    q.includes("pressure")
  ) {
    return "Pressure is an important operating parameter for fluid machinery. A significant deviation from the expected operating range can affect performance. In the simulator, changing pressure allows you to explore its effect as part of an educational model.";
  }

  if (
    q.includes("machine") ||
    q.includes("pump")
  ) {
    return "The current project uses a centrifugal pump as the example machine. You can explore its operating conditions through the Simulator and investigate alternate futures through the What-If Time Travel module.";
  }

  return "I can help you explore mechanical engineering scenarios. Ask me about RPM, load, temperature, pressure, vibration, efficiency, machine health, or What-If scenarios.";
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hello! I am the Mechanical Time Machine Engineering Assistant. Ask me about machine health, vibration, RPM, load, temperature, pressure, efficiency, or What-If scenarios.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  function sendMessage(text?: string) {
    const question = (text ?? input).trim();

    if (!question || isThinking) {
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      text: question,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");
    setIsThinking(true);

    window.setTimeout(() => {
      const response: Message = {
        id: Date.now() + 1,
        role: "assistant",
        text: generateResponse(question),
      };

      setMessages((previous) => [
        ...previous,
        response,
      ]);

      setIsThinking(false);
    }, 700);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage();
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
              className="text-sm font-medium text-slate-600 hover:text-[#0b8f7a]"
            >
              Simulator
            </Link>

            <Link
              href="/chatbot"
              className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-[#0b6f60]"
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

            <span>AI Assistant</span>
          </div>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            <div>

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                🤖 Engineering Intelligence
              </div>

              <h2 className="text-4xl font-extrabold tracking-tight text-[#092f2a] md:text-5xl">
                AI Engineering Assistant
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                Explore machine behavior, operating
                conditions, and mechanical engineering
                concepts through an interactive assistant.
              </p>

            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">

              <span className="flex h-3 w-3 rounded-full bg-emerald-500" />

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Assistant Status
                </p>

                <p className="font-bold text-emerald-900">
                  Online
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-8">

        <div className="grid gap-6 lg:grid-cols-4">

          {/* CHAT */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-3">

            {/* CHAT HEADER */}
            <div className="border-b border-slate-200 bg-white p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b3d35] text-2xl text-white">
                  🤖
                </div>

                <div>

                  <h3 className="font-extrabold text-[#0b3d35]">
                    Mechanical AI Assistant
                  </h3>

                  <p className="text-xs text-slate-400">
                    Mechanical Time Machine
                  </p>

                </div>

              </div>

            </div>

            {/* MESSAGES */}
            <div className="h-[520px] overflow-y-auto bg-[#f8fafb] p-5">

              <div className="space-y-5">

                {messages.map((message) => (

                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-7 shadow-sm ${
                        message.role === "user"
                          ? "rounded-br-md bg-[#0b3d35] text-white"
                          : "rounded-bl-md border border-slate-200 bg-white text-slate-600"
                      }`}
                    >

                      {message.role === "assistant" && (
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#0b8f7a]">
                          <span>🤖</span>
                          Engineering Assistant
                        </div>
                      )}

                      {message.text}

                    </div>

                  </div>

                ))}

                {isThinking && (
                  <div className="flex justify-start">

                    <div className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-5 py-4">

                      <div className="flex items-center gap-2">

                        <span className="h-2 w-2 animate-bounce rounded-full bg-[#0b8f7a]" />

                        <span
                          className="h-2 w-2 animate-bounce rounded-full bg-[#0b8f7a]"
                          style={{
                            animationDelay: "150ms",
                          }}
                        />

                        <span
                          className="h-2 w-2 animate-bounce rounded-full bg-[#0b8f7a]"
                          style={{
                            animationDelay: "300ms",
                          }}
                        />

                        <span className="ml-2 text-xs text-slate-400">
                          Analyzing...
                        </span>

                      </div>

                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* INPUT */}
            <div className="border-t border-slate-200 bg-white p-5">

              <form
                onSubmit={handleSubmit}
                className="flex gap-3"
              >

                <input
                  value={input}
                  onChange={(event) =>
                    setInput(event.target.value)
                  }
                  placeholder="Ask a mechanical engineering question..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#0b8f7a] focus:bg-white focus:ring-2 focus:ring-emerald-100"
                />

                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  className="rounded-xl bg-[#0b3d35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#086f60] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Send
                </button>

              </form>

              <p className="mt-3 text-center text-[11px] text-slate-400">
                Educational engineering assistant •
                Simulation-based responses
              </p>

            </div>

          </section>

          {/* SIDEBAR */}
          <aside className="space-y-6">

            {/* QUICK QUESTIONS */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50">
                  💡
                </div>

                <div>

                  <p className="text-xs font-bold uppercase tracking-widest text-sky-600">
                    Explore
                  </p>

                  <h3 className="font-extrabold text-[#0b3d35]">
                    Quick Questions
                  </h3>

                </div>

              </div>

              <div className="mt-5 space-y-3">

                {quickQuestions.map((question) => (

                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    disabled={isThinking}
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-left text-xs font-semibold leading-5 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-[#0b6f60] disabled:opacity-50"
                  >
                    {question}
                  </button>

                ))}

              </div>

            </div>

            {/* MODULES */}
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">

              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                Connected Modules
              </p>

              <h3 className="mt-1 font-extrabold text-[#0b3d35]">
                Explore The Platform
              </h3>

              <div className="mt-5 space-y-3">

                <ModuleLink
                  href="/simulator"
                  icon="🎛️"
                  title="Machine Simulator"
                  description="Change machine parameters"
                />

                <ModuleLink
                  href="/what-if"
                  icon="🌀"
                  title="What-If Engine"
                  description="Explore alternate futures"
                />

                <ModuleLink
                  href="/timeline"
                  icon="⏳"
                  title="Machine Timeline"
                  description="Study machine history"
                />

                <ModuleLink
                  href="/machines"
                  icon="⚙️"
                  title="Machines"
                  description="Explore machine profiles"
                />

              </div>

            </div>

            {/* NOTICE */}
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">

              <div className="flex gap-3">

                <span className="text-lg">
                  ⚠️
                </span>

                <div>

                  <h4 className="text-sm font-bold text-amber-900">
                    Educational AI
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-amber-800">
                    Current responses are generated by
                    a local rule-based assistant. The
                    knowledge-base AI/RAG system will be
                    connected in the next development stage.
                  </p>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            Mechanical Time Machine AI • Engineering Assistant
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
   MODULE LINK
========================================================= */

function ModuleLink({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-emerald-200 hover:bg-emerald-50"
    >

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-lg">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="truncate text-sm font-bold text-[#0b3d35]">
          {title}
        </p>

        <p className="truncate text-xs text-slate-400">
          {description}
        </p>

      </div>

      <span className="ml-auto text-slate-300">
        →
      </span>
    </Link>
  );
}