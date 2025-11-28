import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Zap,
  Palette,
  Share2,
  Lock,
  Smartphone,
  Check,
} from "lucide-react";

export default function NotesLanding() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] via-black to-[#020617] text-white overflow-hidden">
      {/* Global background accents */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-10 h-80 w-80 bg-[#23b5b5]/30 rounded-full blur-3xl" />
        <div className="absolute top-40 right-0 h-80 w-80 bg-purple-500/25 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 bg-cyan-500/20 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/5 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#23b5b5] to-cyan-400 flex items-center justify-center shadow-lg shadow-[#23b5b5]/40">
              <Palette size={18} className="text-black" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              Notes<span className="text-[#23b5b5]">Flow</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <button className="hover:text-white transition-colors">
              Features
            </button>
            <button className="hover:text-white transition-colors">
              Pricing
            </button>
            <button className="hover:text-white transition-colors">
              Security
            </button>
            <button className="px-4 py-2 rounded-lg border border-white/10 hover:border-[#23b5b5]/60 text-gray-200 hover:text-white text-xs font-medium transition-all">
              Sign in
            </button>
            <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-semibold px-5 py-2 rounded-lg text-xs shadow-lg shadow-[#23b5b5]/40 transition-all">
              Get Started
            </button>
          </div>
          <button className="md:hidden px-3 py-2 rounded-md bg-white/5 border border-white/10 text-xs">
            Menu
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute -top-10 right-10 hidden md:block animate-pulse-slow">
            <div className="px-4 py-2 rounded-full bg-black/60 border border-white/10 shadow-lg shadow-[#23b5b5]/40 flex items-center gap-2 text-xs text-gray-300 backdrop-blur-xl">
              <Zap size={14} className="text-[#facc15]" />
              <span>AI-powered organization</span>
            </div>
          </div>

          <div className="grid md:grid-cols-[1.1fr,1fr] gap-12 items-center">
            {/* Hero copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-gray-300 backdrop-blur-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-[#23b5b5]" />
                New: Smart doodle notes
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                Unleash your
                <span className="block bg-gradient-to-r from-[#23b5b5] via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  creative thinking
                </span>
              </h1>
              <p className="text-base md:text-lg text-gray-400 max-w-xl">
                NotesFlow blends powerful note-taking with free-form drawing so
                you can type, sketch, and organize every idea in one beautiful
                space.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-semibold px-7 py-3 rounded-xl text-sm flex items-center gap-2 shadow-xl shadow-[#23b5b5]/50 transition-all hover:-translate-y-0.5">
                  Start creating free
                  <ArrowRight size={18} />
                </button>
                <button className="border border-white/10 hover:border-[#23b5b5]/60 text-gray-200 hover:text-white font-medium px-7 py-3 rounded-xl text-sm backdrop-blur-lg bg-white/5 transition-all flex items-center gap-2">
                  Watch demo
                  <Share2 size={16} className="text-[#23b5b5]" />
                </button>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 mt-4">
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-[#23b5b5]" />
                  No credit card needed
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={14} className="text-green-400" />
                  End‑to‑end encryption
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone size={14} className="text-cyan-400" />
                  Works on all devices
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative">
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-3xl bg-gradient-to-br from-[#23b5b5]/40 to-cyan-500/30 blur-2xl" />
              <div className="absolute -bottom-10 -right-8 h-28 w-28 rounded-full bg-gradient-to-tr from-purple-500/40 to-fuchsia-500/40 blur-3xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-4 shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between mb-3 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                  <span>notesflow.sketch</span>
                </div>

                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-black/70 to-slate-900/90 p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#23b5b5] to-cyan-400 flex items-center justify-center text-black">
                        <Zap size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Today • Idea</p>
                        <p className="text-sm font-semibold">
                          Whiteboard Brainstorm
                        </p>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-gray-300">
                      Live sync
                    </button>
                  </div>

                  <div className="relative rounded-xl bg-gradient-to-br from-slate-900 to-black border border-white/5 h-40 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#23b5b5_0,transparent_55%),radial-gradient(circle_at_bottom,purple_0,transparent_55%)] opacity-30" />
                    <svg
                      className="relative z-10 w-full h-full text-[#23b5b5]"
                      viewBox="0 0 400 240"
                    >
                      <path
                        d="M 40 190 Q 120 80 220 140 T 360 60"
                        stroke="#22c55e"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        className="animate-[dash_8s_ease-in-out_infinite]"
                      />
                      <circle
                        cx="90"
                        cy="80"
                        r="14"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="3"
                      />
                      <rect
                        x="210"
                        y="70"
                        width="80"
                        height="50"
                        fill="none"
                        stroke="#a855f7"
                        strokeWidth="3"
                        rx="10"
                      />
                      <circle
                        cx="310"
                        cy="150"
                        r="12"
                        fill="#22c55e"
                        opacity="0.8"
                      />
                    </svg>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {["#f97316", "#22c55e", "#3b82f6", "#a855f7"].map(
                        (c, i) => (
                          <button
                            key={c}
                            className={`h-6 w-6 rounded-full border border-white/10 shadow-sm shadow-black/40 ${
                              i === 2 ? "ring-2 ring-white/60" : ""
                            }`}
                            style={{ background: c }}
                          />
                        )
                      )}
                      <button className="flex items-center justify-center h-7 w-7 rounded-full border border-dashed border-gray-500/70 text-[10px] text-gray-300 hover:border-[#23b5b5]/70 hover:text-[#23b5b5] transition-colors">
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-gray-300">
                      <Share2 size={14} className="text-[#23b5b5]" />
                      Share with team
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
                  <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex flex-col gap-1">
                    <span className="text-gray-400">Notes</span>
                    <span className="font-semibold text-white">1,248</span>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex flex-col gap-1">
                    <span className="text-gray-400">Workspaces</span>
                    <span className="font-semibold text-white">6</span>
                  </div>
                  <div className="rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/40 px-3 py-2 flex flex-col gap-1">
                    <span className="text-gray-300">Sync</span>
                    <span className="font-semibold text-[#22c55e]">
                      <span className="inline-block h-2 w-2 rounded-full bg-[#22c55e] mr-1" />
                      Live
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#23b5b5]">
              Built for thinkers
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Powerful features, zero friction
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
              Capture quick ideas or design full projects with smart structure,
              creative tools, and delightful performance.
            </p>
          </div>

          <div className="space-y-20">
            {/* Feature 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                  Smart, automatic organization
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6">
                  Tags, folders, and AI help group your notes automatically so
                  you can focus on thinking, not sorting.
                </p>
                <div className="space-y-4">
                  <FeatureBullet
                    label="Auto-tagging"
                    description="Notes are grouped by topic, project, and mood in seconds."
                    color="purple"
                  />
                  <FeatureBullet
                    label="Blazing fast search"
                    description="Find that sketch or sentence instantly with unified search."
                    color="purple"
                  />
                </div>
              </div>

              <div className="order-1 md:order-2">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(35,181,181,0.2)_1px,transparent_1px),linear-gradient(-45deg,rgba(56,189,248,0.15)_1px,transparent_1px)] bg-[length:60px_60px] opacity-30" />
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between text-xs text-gray-300">
                      <span>Smart Collections</span>
                      <span className="rounded-full bg-black/60 px-2 py-1 border border-white/10">
                        Auto • On
                      </span>
                    </div>
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between rounded-xl bg-black/60 border border-white/10 px-4 py-3">
                        <div>
                          <p className="font-medium">Meeting notes</p>
                          <p className="text-gray-500 text-[11px]">
                            48 notes • synced calendar tags
                          </p>
                        </div>
                        <span className="text-[#23b5b5] font-semibold">
                          • Live
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-black/50 border border-white/5 px-4 py-3">
                        <div>
                          <p className="font-medium">Ideas & sketches</p>
                          <p className="text-gray-500 text-[11px]">
                            132 notes • mostly hand‑drawn
                          </p>
                        </div>
                        <span className="text-gray-300">→</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-black/50 border border-white/5 px-4 py-3">
                        <div>
                          <p className="font-medium">Inbox</p>
                          <p className="text-gray-500 text-[11px]">
                            9 unsorted notes • AI suggestions
                          </p>
                        </div>
                        <button className="text-[11px] text-[#23b5b5]">
                          Organize
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-purple-500/25 via-black to-slate-900 border border-purple-500/30 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,180,254,0.4),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.35),transparent_55%)] opacity-60" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>Canvas tools</span>
                    <span className="rounded-full bg-black/50 px-3 py-1 border border-white/10 flex items-center gap-1">
                      <Palette size={14} className="text-purple-300" />
                      Advanced
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {["Pen", "Highlighter", "Shape", "Lasso", "Eraser"].map(
                      (tool, i) => (
                        <button
                          key={tool}
                          className={`px-3 py-1.5 rounded-full border text-xs ${
                            i === 2
                              ? "bg-white text-black border-white shadow-md"
                              : "border-white/20 bg-white/5 text-gray-200"
                          }`}
                        >
                          {tool}
                        </button>
                      )
                    )}
                  </div>
                  <div className="mt-3 rounded-xl bg-black/70 border border-white/10 h-40 overflow-hidden relative">
                    <svg
                      className="w-full h-full"
                      viewBox="0 0 400 200"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M 40 160 Q 100 60 170 120 T 360 80"
                        stroke="#a855f7"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="110"
                        cy="70"
                        r="16"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="3"
                      />
                      <rect
                        x="200"
                        y="60"
                        width="80"
                        height="50"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        rx="10"
                      />
                      <polygon
                        points="310,140 330,110 350,140"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                  Draw, sketch, and design
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6">
                  Switch seamlessly between typing and drawing to map flows,
                  wireframes, or quick ideas without leaving your note.
                </p>
                <div className="space-y-4">
                  <FeatureBullet
                    label="Free-form drawing"
                    description="A fluid canvas for doodles, diagrams, and handwritten notes."
                    color="purple"
                  />
                  <FeatureBullet
                    label="Precision shapes"
                    description="Snap‑perfect circles, arrows, and boards with smart guides."
                    color="purple"
                  />
                  <FeatureBullet
                    label="Rich color system"
                    description="Custom palettes, gradients, and opacity controls for detail."
                    color="purple"
                  />
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                  Extend with plugins
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6">
                  Turn NotesFlow into your personal command center with
                  calendar, kanban, and database views.
                </p>
                <div className="space-y-3 bg-black/60 border border-white/10 rounded-2xl p-5 text-xs">
                  <PluginRow
                    title="Calendar view"
                    description="See your notes on a timeline."
                    active
                  />
                  <PluginRow
                    title="Kanban board"
                    description="Turn tasks into visual flows."
                    active
                  />
                  <PluginRow
                    title="Database view"
                    description="Filter and query anything."
                  />
                  <PluginRow
                    title="Outliner"
                    description="Zoom into nested ideas."
                  />
                </div>
              </div>

              <div className="order-1 md:order-2">
                <div className="bg-gradient-to-br from-cyan-500/20 via-black to-slate-900 border border-cyan-500/30 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.35),transparent_55%)] opacity-70" />
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between text-xs text-gray-300">
                      <span>Workspace layouts</span>
                      <span className="rounded-full bg-black/60 border border-white/10 px-3 py-1">
                        3 active
                      </span>
                    </div>
                    <div className="space-y-3 text-xs">
                      <LayoutCard label="Daily journal" width="w-3/4" />
                      <LayoutCard label="Sprint board" width="w-1/2" />
                      <LayoutCard label="Research hub" width="w-2/3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-green-500/20 via-black to-slate-900 border border-green-500/30 rounded-2xl p-6 relative overflow-hidden h-72 flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.4),transparent_55%)] opacity-60" />
                <svg
                  className="relative z-10 w-full h-full text-green-400"
                  viewBox="0 0 400 260"
                >
                  <rect
                    x="70"
                    y="60"
                    width="260"
                    height="150"
                    rx="24"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="3"
                  />
                  <circle
                    cx="200"
                    cy="135"
                    r="32"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2"
                  />
                  <path
                    d="M 185 135 L 196 148 L 220 124"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="200"
                    y1="50"
                    x2="200"
                    y2="30"
                    stroke="#22c55e"
                    strokeWidth="2"
                  />
                  <circle cx="200" cy="30" r="8" fill="#22c55e" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                  Secure and lightning fast
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6">
                  End‑to‑end encryption, instant sync, and a performance‑first
                  engine keep every workspace responsive and safe.
                </p>
                <div className="space-y-4">
                  <FeatureBullet
                    label="End‑to‑end encryption"
                    description="Your notes stay private across every device."
                    color="green"
                  />
                  <FeatureBullet
                    label="Real-time sync"
                    description="See updates from teammates appear instantly."
                    color="green"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#23b5b5]">
              Pricing
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Simple, fair plans
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
              Start free and upgrade only when you need more collaborators and
              power features.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$0",
                tagline: "For capturing quick ideas.",
                highlight: false,
                badge: "Free forever",
              },
              {
                name: "Pro",
                price: "$9.99",
                tagline: "For creators and teams.",
                highlight: true,
                badge: "Most popular",
              },
              {
                name: "Enterprise",
                price: "Custom",
                tagline: "For secure, large teams.",
                highlight: false,
                badge: "Talk to sales",
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`relative rounded-2xl border-2 ${
                  plan.highlight
                    ? "border-[#23b5b5] bg-gradient-to-b from-[#23b5b5]/15 via-black to-black/90 shadow-xl shadow-[#23b5b5]/30 scale-[1.03]"
                    : "border-white/10 bg-gradient-to-b from-white/5 via-black to-black"
                } p-6 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                {plan.highlight ? (
                  <div className="absolute -top-3 left-6 text-[10px] px-2.5 py-1 rounded-full bg-[#23b5b5] text-black font-semibold shadow-md shadow-[#23b5b5]/50">
                    {plan.badge}
                  </div>
                ) : (
                  <div className="text-[10px] inline-flex px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 w-fit">
                    {plan.badge}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                  <p className="text-xs text-gray-400">{plan.tagline}</p>
                </div>
                <div className="flex items-end gap-1">
                  <p className="text-3xl font-bold text-[#23b5b5]">
                    {plan.price}
                  </p>
                  {plan.price !== "Custom" && (
                    <span className="text-xs text-gray-400 mb-1">/month</span>
                  )}
                </div>
                <button
                  className={`w-full py-2.5 rounded-lg text-sm font-semibold mt-1 transition-all ${
                    plan.highlight
                      ? "bg-[#23b5b5] text-black hover:bg-[#1a9999] hover:shadow-xl hover:shadow-[#23b5b5]/50"
                      : "border border-white/15 text-gray-100 hover:border-[#23b5b5] hover:text-[#23b5b5]"
                  }`}
                >
                  {plan.highlight ? "Start Pro trial" : "Get started"}
                </button>
                <ul className="space-y-2 text-xs text-gray-300 mt-2">
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-[#23b5b5]" /> Unlimited
                    canvases
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={16} className="text-[#23b5b5]" /> Drawing &
                    shape tools
                  </li>
                  {plan.highlight && (
                    <>
                      <li className="flex items-center gap-2">
                        <Check size={16} className="text-[#23b5b5]" /> AI
                        organization & smart search
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={16} className="text-[#23b5b5]" /> Real‑time
                        collaboration
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={16} className="text-[#23b5b5]" /> Priority
                        support
                      </li>
                    </>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(35,181,181,0.4),transparent_60%),radial-gradient(circle_at_bottom,rgba(124,58,237,0.4),transparent_60%)] opacity-60" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to see your ideas differently?
          </h2>
          <p className="text-sm md:text-base text-gray-300 mb-8">
            Join thousands of designers, founders, and students bringing their
            notes to life with NotesFlow.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-semibold px-10 py-3 rounded-xl text-sm shadow-2xl shadow-[#23b5b5]/50 transition-all hover:-translate-y-0.5">
              Start free in 30 seconds
            </button>
            <button className="border border-white/20 bg-black/40 hover:border-[#23b5b5] text-gray-100 px-8 py-3 rounded-xl text-sm backdrop-blur-lg transition-all">
              Book a live walkthrough
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 bg-black/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8 text-sm">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#23b5b5] to-cyan-400 flex items-center justify-center">
                  <Palette size={16} className="text-black" />
                </div>
                <span className="text-lg font-semibold">
                  Notes<span className="text-[#23b5b5]">Flow</span>
                </span>
              </div>
              <p className="text-gray-400 text-xs max-w-xs">
                A canvas‑first notes app for people who think in words, shapes,
                and everything in between.
              </p>
            </div>
            <FooterColumn
              title="Product"
              links={["Features", "Pricing", "Security", "Changelog"]}
            />
            <FooterColumn
              title="Company"
              links={["About", "Blog", "Careers", "Contact"]}
            />
            <FooterColumn
              title="Legal"
              links={["Privacy", "Terms", "Cookies", "Status"]}
            />
          </div>
          <div className="border-t border-white/10 pt-4 flex flex-wrap items-center justify-between gap-4 text-[11px] text-gray-500">
            <p>
              © {new Date().getFullYear()} NotesFlow Inc. All rights reserved.
            </p>
            <div className="flex gap-4">
              <button className="hover:text-gray-300 transition-colors">
                Twitter
              </button>
              <button className="hover:text-gray-300 transition-colors">
                Discord
              </button>
              <button className="hover:text-gray-300 transition-colors">
                Product Hunt
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Helpers in plain JS/JSX */

function FeatureBullet({ label, description, color }) {
  const bg = color === "purple" ? "bg-purple-500/20" : "bg-green-500/20";
  const icon = color === "purple" ? "text-purple-300" : "text-green-300";
  return (
    <div className="flex items-start gap-3">
      <div className={`${bg} rounded-full p-2 mt-1`}>
        <Check size={18} className={icon} />
      </div>
      <div>
        <p className="font-semibold text-sm">{label}</p>
        <p className="text-gray-500 text-xs">{description}</p>
      </div>
    </div>
  );
}

function PluginRow({ title, description, active }) {
  return (
    <div className="flex items-center justify-between pb-3 last:pb-0 border-b border-white/5 last:border-none">
      <div>
        <p className="font-semibold text-sm text-gray-100">{title}</p>
        <p className="text-gray-500 text-[11px]">{description}</p>
      </div>
      <div
        className={`w-11 h-6 rounded-full flex items-center px-1 ${
          active ? "bg-[#23b5b5]" : "bg-gray-600"
        }`}
      >
        <div
          className={`h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${
            active ? "translate-x-4" : ""
          }`}
        />
      </div>
    </div>
  );
}

function LayoutCard({ label, width }) {
  return (
    <div className="rounded-xl bg-black/70 border border-cyan-500/30 px-4 py-3 space-y-2">
      <p className="text-xs text-gray-100">{label}</p>
      <div className="h-1.5 rounded-full bg-cyan-500/20">
        <div className={`h-full ${width} rounded-full bg-cyan-400`} />
      </div>
    </div>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold mb-3 text-sm">{title}</h4>
      <ul className="space-y-2 text-xs text-gray-400">
        {links.map((link) => (
          <li
            key={link}
            className="hover:text-[#23b5b5] cursor-pointer transition-colors"
          >
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
}
