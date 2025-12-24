import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Sparkles,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Clock,
  Plus,
  Calendar,
  Mic,
  Settings,
  Lock,
  Users,
  Zap,
  Github,
  Slack,
  Trello,
  Mail,
  Cpu,
  Code2,
  Bell,
  MessageSquare,
  Cloud,
  Layout,
  ChevronDown,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  FileEdit,
} from "lucide-react";
import logo  from  "./logo.png";
// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Different floating speeds for parallax effect
const floatSlow = {
  animate: {
    y: [-20, 20, -20],
    rotate: [0, 2, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};

const floatFast = {
  animate: {
    y: [15, -15, 15],
    rotate: [0, -2, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
};

const floatReverse = {
  animate: {
    y: [-10, 25, -10],
    x: [0, 5, 0],
    transition: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 },
  },
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Icon Box */}
                        <a
      href="https://explified.com"
 
      rel="noopener noreferrer"
      className="text-[13px] font-medium tracking-wide"
    
    ><div className="w-9 h-9 rounded-xl  flex items-center justify-center ">
 <img
        src={logo} // or imported logo variable
        alt="Logo"
        className="w-8 h-8 object-contain"
      />
          </div></a>

          {/* Title Text */}
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-extrabold text-white tracking-[-0.3px]">
              Notes
            </span>
            <span className="text-xs md:text-sm font-semibold text-[#23b5b5] tracking-normal">
                <a
      href="https://explified.com"

      rel="noopener noreferrer"
      className="text-[13px] font-medium tracking-wide"
      style={{ color: "#1B8F8F" }}
    >by Explified</a>
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-medium text-gray-400 hover:text-[#23b5b5] transition-colors"
          >
            Features
          </a>
          {/* <a href="#workflow" className="text-sm font-medium text-gray-400 hover:text-[#23b5b5] transition-colors">Workflow</a> */}
          <a
            href="#pricing"
            className="text-sm font-medium text-gray-400 hover:text-[#23b5b5] transition-colors"
          >
            Pricing
          </a>
        </div>

        <div className="hidden md:block">
          <a
            href="https://app.explified.com"
            className="px-6 py-2.5 rounded-full bg-[#156d6d] hover:bg-[#23b5b5] text-white text-sm font-bold transition-all shadow-[0_0_20px_rgba(35,181,181,0.2)] hover:shadow-[0_0_30px_rgba(35,181,181,0.4)] inline-flex items-center justify-center"
          >
            Login
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#050505] border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6 text-center">
              <a
                href="#features"
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-[#23b5b5]"
              >
                Features
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 120]);

  // Typing effect state
  const [text, setText] = useState("");
  const fullText = "Launch strategy for Q4...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        setTimeout(() => {
          index = 0;
        }, 2000);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-32 md:pt-48 md:pb-48 overflow-hidden flex flex-col items-center min-h-[110vh] justify-start">
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div
        style={{ y: y1 }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#23b5b5] opacity-[0.08] blur-[120px] rounded-full pointer-events-none"
      />
      <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-[#156d6d] opacity-[0.1] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* --- TEXT CONTENT --- */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-8"
          >
            Your second brain, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#23b5b5] to-[#156d6d] drop-shadow-[0_0_30px_rgba(35,181,181,0.3)]">
              supercharged by AI.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Capture ideas, write code, and manage projects in a workspace that
            thinks with you. Automated organization for chaotic minds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="https://app.explified.com"
              className="px-8 py-4 rounded-full bg-[#156d6d] hover:bg-[#23b5b5] text-white font-bold text-lg transition-all shadow-[0_0_30px_rgba(35,181,181,0.25)] flex items-center justify-center gap-2 group hover:scale-105"
            >
              Coming Soon
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* --- MAIN DASHBOARD VISUAL --- */}
        <motion.div
          initial={{ opacity: 0, rotateX: 20, z: -100 }}
          animate={{ opacity: 1, rotateX: 0, z: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto max-w-6xl perspective-1000 mt-10"
        >
          {/* Main App Window */}
          <div className="relative rounded-xl md:rounded-2xl border border-white/10 bg-[#0c0c0c]/90 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[16/10] group z-10">
            {/* Top Bar */}
            <div className="h-12 bg-[#111] border-b border-white/5 flex items-center px-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="hidden md:flex items-center gap-2 bg-black/50 px-3 py-1 rounded-md border border-white/5 text-xs text-gray-400">
                  <Lock size={10} /> Private Workspace
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-[#111] bg-gray-700 flex items-center justify-center text-[10px] text-white"
                    >
                      {i === 1 ? "JD" : i === 2 ? "AS" : "ME"}
                    </div>
                  ))}
                </div>
                <div className="w-px h-4 bg-white/10"></div>
                <Bell size={16} className="text-gray-500" />
              </div>
            </div>

            {/* App Content */}
            <div className="flex h-full">
              {/* Sidebar */}
              <div className="hidden md:flex w-56 border-r border-white/5 flex-col bg-[#0e0e0e] p-4 space-y-4">
                <div className="space-y-1">
                  {["Inbox", "Today", "Upcoming"].map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                        i === 1
                          ? "bg-[#23b5b5]/10 text-[#23b5b5]"
                          : "text-gray-400"
                      }`}
                    >
                      {i === 0 ? (
                        <MessageSquare size={14} />
                      ) : i === 1 ? (
                        <Calendar size={14} />
                      ) : (
                        <Clock size={14} />
                      )}
                      {item}
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/5">
                  <div className="text-[10px] font-bold text-gray-600 uppercase mb-2">
                    Projects
                  </div>
                  <div className="h-2 w-3/4 bg-white/5 rounded mb-2"></div>
                  <div className="h-2 w-1/2 bg-white/5 rounded mb-2"></div>
                </div>
              </div>

              {/* Editor Area */}
              <div className="flex-1 bg-[#0c0c0c] p-8 md:p-12 relative overflow-hidden">
                {/* Live Typing Header */}
                <div className="max-w-2xl">
                  <h1 className="text-4xl font-bold text-white mb-6 flex items-center">
                    {text}
                    <span className="w-1 h-8 bg-[#23b5b5] ml-1 animate-pulse"></span>
                  </h1>

                  {/* Content Blocks */}
                  <div className="space-y-4 text-gray-300">
                    <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg border border-white/5 border-l-4 border-l-[#23b5b5]">
                      <Sparkles size={16} className="text-[#23b5b5]" />
                      <span className="text-sm">
                        AI Insight: "This timeline conflicts with the
                        Engineering Sprint."
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="h-24 bg-[#111] rounded-lg border border-white/5 p-4">
                        <div className="text-xs text-gray-500 mb-2">Status</div>
                        <div className="text-[#23b5b5] font-bold">On Track</div>
                        <div className="w-full bg-gray-800 h-1 mt-4 rounded-full">
                          <div className="w-[70%] h-full bg-[#23b5b5] rounded-full"></div>
                        </div>
                      </div>
                      <div className="h-24 bg-[#111] rounded-lg border border-white/5 p-4 flex items-center justify-center border-dashed">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Plus size={12} /> Add Widget
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- FLOATING 3D WIDGETS --- */}

          {/* 1. Voice Note Visualizer */}
          <motion.div
            variants={floatSlow}
            animate="animate"
            className="absolute -left-8 bottom-32 md:-left-16 bg-[#111]/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl z-20 w-64 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#23b5b5]/20 flex items-center justify-center text-[#23b5b5] animate-pulse">
                <Mic size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-bold text-white">
                    Recording...
                  </span>
                  <span className="text-[10px] text-gray-400">00:42</span>
                </div>
                <div className="flex items-end gap-1 h-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, Math.random() * 20 + 4, 4] }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: i * 0.05,
                      }}
                      className="w-1 bg-[#23b5b5] rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Code Snippet Window */}
          <motion.div
            variants={floatFast}
            animate="animate"
            className="absolute -right-6 top-10 md:-right-20 bg-[#0d0d0d] border border-white/10 p-4 rounded-xl shadow-[0_0_40px_rgba(35,181,181,0.1)] z-20 w-72 hidden md:block"
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Code2 size={14} className="text-yellow-500" />
                <span className="text-xs text-gray-400">script.js</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
              </div>
            </div>
            <div className="font-mono text-[10px] text-gray-400 space-y-1">
              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">optimize</span> = (){" "}
                <span className="text-purple-400">=&gt;</span> {"{"}
              </p>
              <p className="pl-4">
                return <span className="text-green-400">"Explified"</span>;
              </p>
              <p>{"}"}</p>
            </div>
          </motion.div>

          {/* 3. AI Chat Bubble */}
          <motion.div
            variants={floatReverse}
            animate="animate"
            className="absolute -left-4 top-20 md:-left-12 bg-[#050505] border border-[#23b5b5] p-4 rounded-xl shadow-[0_0_30px_rgba(35,181,181,0.2)] z-30 w-52"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#156d6d] to-[#23b5b5] flex-shrink-0 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#23b5b5] mb-1">
                  AI Assistant
                </div>
                <div className="text-xs text-gray-300 leading-tight">
                  "I've summarized the meeting notes into 3 tasks."
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4. File Upload */}
          <motion.div
            variants={floatSlow}
            animate="animate"
            className="absolute -right-2 bottom-40 md:-right-10 bg-[#111] border border-white/10 p-3 rounded-lg shadow-xl z-20 w-48 flex items-center gap-3"
          >
            <div className="bg-blue-500/20 p-2 rounded text-blue-400">
              <Cloud size={18} />
            </div>
            <div className="flex-1">
              <div className="text-xs text-white mb-1">Uploading...</div>
              <div className="w-full bg-gray-700 h-1 rounded-full">
                <motion.div
                  animate={{ width: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="h-full bg-blue-500 rounded-full"
                />
              </div>
            </div>
            <CheckCircle2 size={14} className="text-green-500" />
          </motion.div>

          {/* 5. Team Activity */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute left-1/2 -translate-x-1/2 -bottom-6 bg-[#23b5b5] text-black px-4 py-2 rounded-full font-bold text-xs shadow-[0_0_20px_rgba(35,181,181,0.5)] z-40 flex items-center gap-2"
          >
            <Users size={14} />
            <span>5 Teammates active now</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// --- WORKFLOW SECTION ---
const WorkflowSection = () => {
  return (
    <section
      id="workflow"
      className="py-24 bg-[#080808] overflow-hidden relative border-t border-white/5"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-2 text-[#23b5b5] font-bold mb-4"
            >
              <Zap size={20} />
              <span>Intelligent Workflow</span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
            >
              Connect your thoughts <br /> to your{" "}
              <span className="text-[#23b5b5]">ecosystem.</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-400 text-lg mb-8 leading-relaxed"
            >
              Explified isn't just a notepad. It's a central hub. Mention a bug,
              and it syncs to GitHub. Write a task, and it lands in Slack. No
              manual entry required.
            </motion.p>

            <motion.ul variants={staggerContainer} className="space-y-4">
              {[
                {
                  icon: <Github size={18} />,
                  text: "Auto-sync code snippets to Gist",
                },
                {
                  icon: <Slack size={18} />,
                  text: "Push meeting summaries to Channels",
                },
                {
                  icon: <Trello size={18} />,
                  text: "Convert bullet points to Cards",
                },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  variants={fadeInUp}
                  className="flex items-center gap-3 text-white bg-white/5 p-3 rounded-xl border border-white/5 hover:border-[#23b5b5]/50 transition-colors"
                >
                  <div className="bg-[#23b5b5]/10 p-2 rounded-lg text-[#23b5b5]">
                    {item.icon}
                  </div>
                  {item.text}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] w-full flex items-center justify-center"
          >
            <div className="relative w-24 h-24 bg-[#156d6d] rounded-2xl flex items-center justify-center border-4 border-[#23b5b5] shadow-[0_0_50px_rgba(35,181,181,0.4)] z-20">
              <Sparkles size={40} className="text-white" />
            </div>

            {[
              { Icon: Slack, top: "10%", left: "50%", delay: 0 },
              { Icon: Github, top: "50%", left: "85%", delay: 1 },
              { Icon: Mail, top: "90%", left: "50%", delay: 2 },
              { Icon: Cpu, top: "50%", left: "15%", delay: 3 },
            ].map((item, i) => (
              <motion.div
                key={i}
                animate={{ y: [-10, 10, -10] }}
                transition={{
                  duration: 3,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-16 h-16 bg-[#111] border border-white/10 rounded-xl flex items-center justify-center z-20"
                style={{
                  top: item.top,
                  left: item.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <item.Icon className="text-gray-400" />
              </motion.div>
            ))}

            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <motion.path
                d="M 50% 50% L 50% 15%"
                className="stroke-white/10 stroke-2"
                fill="none"
              />
              <motion.circle r="3" fill="#23b5b5">
                <animateMotion
                  dur="2s"
                  repeatCount="indefinite"
                  path="M 50% 50% L 50% 15% L 50% 50%"
                />
              </motion.circle>

              <motion.path
                d="M 50% 50% L 85% 50%"
                className="stroke-white/10 stroke-2"
                fill="none"
              />
              <motion.circle r="3" fill="#23b5b5">
                <animateMotion
                  dur="2.5s"
                  repeatCount="indefinite"
                  path="M 50% 50% L 85% 50% L 50% 50%"
                />
              </motion.circle>

              <motion.path
                d="M 50% 50% L 50% 90%"
                className="stroke-white/10 stroke-2"
                fill="none"
              />
              <motion.circle r="3" fill="#23b5b5">
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                  path="M 50% 50% L 50% 90% L 50% 50%"
                />
              </motion.circle>

              <motion.path
                d="M 50% 50% L 15% 50%"
                className="stroke-white/10 stroke-2"
                fill="none"
              />
              <motion.circle r="3" fill="#23b5b5">
                <animateMotion
                  dur="1.8s"
                  repeatCount="indefinite"
                  path="M 50% 50% L 15% 50% L 50% 50%"
                />
              </motion.circle>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const cards = [
    {
      title: "Smart Transcription",
      desc: "Turn voice memos into perfectly formatted text notes instantly.",
      icon: <Mic className="text-white" />,
      size: "md:col-span-8",
    },
    {
      title: "Cloud Sync",
      desc: "Access notes on any device.",
      icon: <Cloud className="text-white" />,
      size: "md:col-span-4",
    },
    {
      title: "End-to-End Encrypted",
      desc: "Your thoughts are yours alone. Secured with military-grade encryption.",
      icon: <Lock className="text-white" />,
      size: "md:col-span-4",
    },
    {
      title: "Collaborative Spaces",
      desc: "Real-time multiplayer editing for your team documentation.",
      icon: <Users className="text-white" />,
      size: "md:col-span-8",
    },
  ];

  return (
    <section id="features" className="py-32 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            More than just <br />
            <span className="text-[#23b5b5]">plain text.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A powerful block-based editor designed for focus. From quick tasks
            to long-form writing, we've got you covered.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -5, borderColor: "rgba(35, 181, 181, 0.4)" }}
              className={`${card.size} group relative p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 transition-all duration-300 overflow-hidden cursor-pointer`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#23b5b5]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#156d6d] flex items-center justify-center mb-6 shadow-lg shadow-[#156d6d]/20 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
              <div className="absolute -bottom-6 -right-6 text-white opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500">
                <Layout size={140} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="py-24 border-t border-white/5 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white mb-4">
            Pricing designed for focus
          </h2>
          <p className="text-gray-400">
            Start for free. Upgrade for AI powers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Free / Personal Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 flex flex-col h-fit hover:border-white/20 transition-colors"
          >
            <h3 className="text-white font-bold text-xl mb-2">Personal</h3>
            <div className="text-xl font-semibold text-[#23b5b5] mb-6">
              Coming Soon
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Unlimited
                Notes
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Sync 2
                Devices
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Basic
                Markdown
              </li>
            </ul>
            <button className="w-full py-3 rounded-xl bg-white/5 text-white font-semibold transition-colors border border-white/10 cursor-not-allowed opacity-60">
              Coming Soon
            </button>
          </motion.div>

          {/* Pro Plan */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-[#0e0e0e] border border-[#23b5b5] relative flex flex-col shadow-[0_0_50px_rgba(35,181,181,0.1)] z-10"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#23b5b5] text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
              Power User
            </div>
            <h3 className="text-white font-bold text-2xl mb-2">Pro</h3>
            <div className="text-xl font-semibold text-[#23b5b5] mb-6">
              Coming Soon
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-white text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> AI
                Auto-complete
              </li>
              <li className="flex items-center gap-3 text-white text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Unlimited
                File Uploads
              </li>
              <li className="flex items-center gap-3 text-white text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Publish to
                Web
              </li>
              <li className="flex items-center gap-3 text-white text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Version
                History
              </li>
            </ul>
            <button className="w-full py-4 rounded-xl bg-[#156d6d] text-white font-bold transition-colors shadow-lg shadow-[#23b5b5]/20 cursor-not-allowed opacity-70">
              Coming Soon
            </button>
          </motion.div>

          {/* Team Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/10 flex flex-col h-fit hover:border-white/20 transition-colors"
          >
            <h3 className="text-white font-bold text-xl mb-2">Team</h3>
            <div className="text-xl font-semibold text-[#23b5b5] mb-6">
              Coming Soon
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Shared
                Workspaces
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Admin
                Controls
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <CheckCircle2 size={16} className="text-[#23b5b5]" /> Real-time
                Comments
              </li>
            </ul>
            <button className="w-full py-3 rounded-xl bg-white/5 text-white font-semibold transition-colors border border-white/10 cursor-not-allowed opacity-60">
              Coming Soon
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "Does Explified support Markdown?",
      a: "Yes, fully standard Markdown support plus Github flavored tables and checklists.",
    },
    {
      q: "Can I use it offline?",
      a: "Absolutely. Explified is local-first, meaning it works offline and syncs when you reconnect.",
    },
    {
      q: "Is my data secure?",
      a: "We use AES-256 encryption. Not even our employees can read your notes.",
    },
    {
      q: "Can I import from Notion/Evernote?",
      a: "Yes, we have a one-click importer for Markdown, HTML, and CSV files.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#050505]">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl bg-[#0a0a0a] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-medium">{faq.q}</span>
                <ChevronDown
                  className={`text-[#23b5b5] transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- NEW FOOTER (matches screenshot) ---
const Footer = () => (
  <footer className="bg-black pt-16 pb-8 border-t border-white/10 text-base w-full">
    <div className="max-w-7xl mx-auto px-6 space-y-10">
      {/* Top link columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-gray-400">
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://labs.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Labs
              </a>
            </li>
            <li>
              <a
                href="https://stream.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Stream
              </a>
            </li>
            <li>
              <a
                href="https://developer.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Developer
              </a>
            </li>
            <li>
              <a
                href="https://affiliate.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Affiliate
              </a>
            </li>
            <li>
              <a
                href="https://beacon.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Beacon
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Products</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://notes.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Notes
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/quickshot/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                QuickShot
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/youtube-summarizer/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Youtube Summariser
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/yt-insight-saas/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                YT Insight
              </a>
            </li>
            <li>
              <a
                href="https://expli.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Expli
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://explified.com/blog/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/our-projects/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Our Projects
              </a>
            </li>
            <li>
              <a
                href="https://community.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Community
              </a>
            </li>
            <li>
              <a
                href="https://academy.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Academy
              </a>
            </li>
            <li>
              <a
                href="https://events.explified.com/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Events
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="https://explified.com/about-us/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                About us
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/partners/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Partners
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/terms-of-service/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/privacy-policy/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="https://explified.com/refund-terms/"
                className="hover:text-[#23b5b5] transition-colors"
              >
                Refund Terms
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center">
             <img
        src={logo} // or imported logo variable
        alt="Logo"
        className="w-8 h-8 object-contain"
      />
          </div>
          <span className="font-semibold text-white text-base">Explified</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-gray-400">
          <a
            href="#"
            className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span className="text-xs md:text-sm">Instagram</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span className="text-xs md:text-sm">LinkedIn</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
          >
            <Youtube className="w-4 h-4" />
            <span className="text-xs md:text-sm">YouTube</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
          >
            <Twitter className="w-4 h-4" />
            <span className="text-xs md:text-sm">Twitter / X</span>
          </a>
        </div>


      </div>
    </div>
  </footer>
);

export default function Notes() {
  return (
    <div className="bg-[#050505] min-h-screen text-slate-200 font-sans selection:bg-[#23b5b5] selection:text-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <WorkflowSection />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}
