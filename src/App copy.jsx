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

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/90 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-[#23b5b5]">NotesFlow</div>
          <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-semibold px-8 py-2 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#23b5b5]/50">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#23b5b5] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#23b5b5] rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Unleash Your{" "}
              <span className="text-[#23b5b5] bg-gradient-to-r from-[#23b5b5] to-cyan-400 bg-clip-text text-transparent">
                Creative
              </span>{" "}
              Potential
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              A powerful notes app that lets you write, doodle, draw shapes, and
              express your ideas freely. Your thoughts, beautifully organized.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-bold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#23b5b5]/50 flex items-center gap-2">
                Start Creating <ArrowRight size={20} />
              </button>
              <button className="border-2 border-[#23b5b5] hover:bg-[#23b5b5]/10 text-[#23b5b5] font-bold px-8 py-3 rounded-lg transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-16 relative">
            <div className="bg-gradient-to-b from-[#23b5b5]/20 to-transparent p-1 rounded-2xl">
              <div className="bg-black/50 backdrop-blur-md rounded-xl p-8 border border-[#23b5b5]/30">
                <div className="aspect-video bg-gradient-to-br from-[#23b5b5]/20 to-black rounded-lg flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,#23b5b5_1px,transparent_1px),linear-gradient(-45deg,#23b5b5_1px,transparent_1px)] bg-[length:60px_60px] opacity-10"></div>
                  <div className="relative z-10 text-center">
                    <Palette
                      className="mx-auto mb-4 text-[#23b5b5]"
                      size={64}
                    />
                    <p className="text-[#23b5b5] font-semibold">
                      Create, Doodle & Share
                    </p>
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Powerful Features for Every Thinker
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: <Zap size={32} />,
                title: "Lightning Fast",
                desc: "Instant responsiveness so your creativity never slows down",
              },
              {
                icon: <Palette size={32} />,
                title: "Rich Editing Tools",
                desc: "Doodle, draw shapes, add colors, and customize everything",
              },
              {
                icon: <Share2 size={32} />,
                title: "Easy Sharing",
                desc: "Share your notes with a single click",
              },
              {
                icon: <Lock size={32} />,
                title: "Secure & Private",
                desc: "Your notes are encrypted and completely private",
              },
              {
                icon: <Smartphone size={32} />,
                title: "Cross Platform",
                desc: "Access your notes on any device, anytime",
              },
              {
                icon: <Zap size={32} />,
                title: "AI Powered",
                desc: "Smart organization and intelligent suggestions",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-[#23b5b5]/10 to-transparent border border-[#23b5b5]/30 rounded-xl p-8 hover:border-[#23b5b5] transition-all duration-300 hover:shadow-lg hover:shadow-[#23b5b5]/20 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="text-[#23b5b5] mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drawing & Doodles Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Express Yourself with{" "}
              <span className="text-[#23b5b5]">Unlimited Tools</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Whether you want to jot down quick thoughts, create elaborate
              doodles, or design with geometric shapes, NotesFlow gives you all
              the tools you need to express your creativity.
            </p>
            <ul className="space-y-4">
              {[
                "Free-form doodles",
                "Shape tools (circles, squares, lines)",
                "Color palette with infinite options",
                "Layer management",
                "Undo/Redo functionality",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-300">
                  <Check size={20} className="text-[#23b5b5]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-[#23b5b5] to-cyan-400 rounded-2xl p-1">
              <div className="bg-black/80 rounded-xl p-8 h-80 flex items-center justify-center relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  <circle
                    cx="150"
                    cy="80"
                    r="30"
                    fill="none"
                    stroke="#23b5b5"
                    strokeWidth="2"
                  />
                  <rect
                    x="100"
                    y="150"
                    width="100"
                    height="80"
                    fill="none"
                    stroke="#23b5b5"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="200"
                    x2="250"
                    y2="200"
                    stroke="#23b5b5"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  <path
                    d="M 80 100 Q 120 50 160 100 T 240 100"
                    stroke="#23b5b5"
                    fill="none"
                    strokeWidth="2"
                    opacity="0.7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Simple, Transparent Pricing
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$0",
                color: "border-gray-600",
                highlight: false,
              },
              {
                name: "Pro",
                price: "$9.99",
                color: "border-[#23b5b5]",
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                color: "border-gray-600",
                highlight: false,
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`${
                  plan.highlight
                    ? "bg-gradient-to-b from-[#23b5b5]/20 to-transparent transform scale-105"
                    : "bg-gradient-to-b from-gray-900/50 to-transparent"
                } border-2 ${
                  plan.color
                } rounded-2xl p-8 transition-all duration-300 hover:shadow-lg`}
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-3xl font-bold text-[#23b5b5] mb-8">
                  {plan.price}
                </p>
                <button
                  className={`w-full py-2 rounded-lg font-bold mb-8 transition-all duration-300 ${
                    plan.highlight
                      ? "bg-[#23b5b5] text-black hover:bg-[#1a9999] hover:shadow-lg hover:shadow-[#23b5b5]/50"
                      : "border border-[#23b5b5] text-[#23b5b5] hover:bg-[#23b5b5]/10"
                  }`}
                >
                  Get Started
                </button>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Check size={18} className="text-[#23b5b5]" /> 5 Notes
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={18} className="text-[#23b5b5]" /> Basic Tools
                  </li>
                  {plan.highlight && (
                    <li className="flex items-center gap-2">
                      <Check size={18} className="text-[#23b5b5]" /> Unlimited
                      Notes
                    </li>
                  )}
                  {plan.highlight && (
                    <li className="flex items-center gap-2">
                      <Check size={18} className="text-[#23b5b5]" /> All
                      Features
                    </li>
                  )}
                  {plan.highlight && (
                    <li className="flex items-center gap-2">
                      <Check size={18} className="text-[#23b5b5]" /> Priority
                      Support
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#23b5b5_1px,transparent_1px),linear-gradient(-45deg,#23b5b5_1px,transparent_1px)] bg-[length:60px_60px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Ready to Create?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join thousands of creators and thinkers using NotesFlow daily
          </p>
          <button className="bg-[#23b5b5] hover:bg-[#1a9999] text-black font-bold px-12 py-4 rounded-lg text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-[#23b5b5]/50">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="text-2xl font-bold text-[#23b5b5] mb-4">
                NotesFlow
              </div>
              <p className="text-gray-400">
                Creating the future of note-taking
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-[#23b5b5] cursor-pointer">
                  Features
                </li>
                <li className="hover:text-[#23b5b5] cursor-pointer">Pricing</li>
                <li className="hover:text-[#23b5b5] cursor-pointer">
                  Security
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-[#23b5b5] cursor-pointer">About</li>
                <li className="hover:text-[#23b5b5] cursor-pointer">Blog</li>
                <li className="hover:text-[#23b5b5] cursor-pointer">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-[#23b5b5] cursor-pointer">Privacy</li>
                <li className="hover:text-[#23b5b5] cursor-pointer">Terms</li>
                <li className="hover:text-[#23b5b5] cursor-pointer">Cookies</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NotesFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
