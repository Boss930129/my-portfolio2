"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Rocket, Users, Zap, CheckCircle, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean architecture",
    description: "Codebases structured for clarity, maintainability, and long-term scale",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Rocket,
    title: "Fast delivery",
    description: "From MVP validation to production-ready SaaS without sacrificing quality",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Users,
    title: "Clear communication",
    description: "Predictable updates and alignment with product and stakeholder goals",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Real-world usability",
    description: "Features and systems designed around measurable value for the business",
    color: "from-purple-500 to-pink-500",
  },
];

const achievements = [
  "Text-to-video generation platforms (script -> automated video pipeline)",
  "AI content generation tools used for marketing and media",
  "Document processing & data extraction systems",
  "Chatbot and agent-based automation tools",
  "Geospatial and mapping platforms",
];

function HighlightCard({ highlight, index }: { highlight: typeof highlights[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotateY: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 30, rotateY: -15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card p-6 group relative overflow-hidden"
    >
      {/* Gradient background on hover */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
      />

      {/* Icon */}
      <motion.div
        className={`w-12 h-12 mb-4 bg-gradient-to-br ${highlight.color} rounded-xl flex items-center justify-center relative`}
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        <highlight.icon size={24} className="text-white relative z-10" />
        {/* Glow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} rounded-xl blur-lg opacity-50 group-hover:opacity-80 transition-opacity`} />
      </motion.div>

      <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
        {highlight.title}
      </h4>
      <p className="text-gray-400 text-sm leading-relaxed">
        {highlight.description}
      </p>
    </motion.div>
  );
}

export default function About() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-200/70" />
      {mounted && (
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      )}

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="text-primary-400" size={20} />
            <span className="text-primary-400 font-display text-sm tracking-wider uppercase">
              About Me
            </span>
            <Sparkles className="text-primary-400" size={20} />
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-white">
            Crafting Digital{" "}
            <span className="gradient-text">Experiences</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Senior full-stack developer with strong experience in AI systems,
            automation, and modern web apps — building platforms that are fast,
            reliable, and ready to scale.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-6">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Who I Am
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  I&apos;m a senior full-stack developer with strong experience in{" "}
                  <span className="text-primary-300 font-medium">
                    AI systems, automation, and modern web apps
                  </span>
                  . I build fast, reliable platforms that solve real problems and are
                  ready to scale.
                </p>
                <p>
                  I focus on{" "}
                  <span className="text-white font-medium">
                    clean architecture, fast delivery, and real-world usability
                  </span>
                  . My goal is not just to ship features, but to create systems that
                  bring measurable value to your business.
                </p>
                <p className="text-gray-400 text-sm">
                  Whether you need to validate an idea, build an MVP, or scale an
                  existing system, I bring a practical, results-driven approach to
                  every project. Let&apos;s build something that works and scales.
                </p>
              </div>
            </motion.div>

            {/* Key Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                I&apos;ve developed AI-driven products such as:
              </h3>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-gray-400 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CheckCircle
                        size={18}
                        className="text-primary-400 mt-1 flex-shrink-0 group-hover:text-cyan-400 transition-colors"
                      />
                    </motion.div>
                    <span className="group-hover:text-gray-300 transition-colors">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* What I can do for you */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                What I can do for you
              </h3>
              <ul className="space-y-3 text-gray-400">
                {[
                  "Build full-stack SaaS apps using Next.js, React, and Node.js",
                  "Develop AI pipelines using Python, LLM APIs, and automation tools",
                  "Create AI agents to automate workflows and reduce manual work",
                  "Design scalable backend systems and APIs",
                  "Optimize performance and prepare systems for growth",
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      size={18}
                      className="text-cyan-400 mt-1 flex-shrink-0"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Featured products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                I&apos;ve worked on products like
              </h3>
              <ul className="space-y-3">
                {[
                  { href: "https://roadsystem.io", label: "roadsystem.io", hint: "Geospatial platform" },
                  { href: "https://upfirst.ai", label: "upfirst.ai", hint: "AI voice agent" },
                  { href: "https://vidau.ai/", label: "vidau.ai", hint: "AI video generation platform" },
                ].map(({ href, label, hint }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-300 hover:text-cyan-300 font-medium underline-offset-2 hover:underline"
                    >
                      {label}
                    </a>
                    <span className="text-gray-500 text-sm"> — {hint}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column - Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <HighlightCard key={index} highlight={highlight} index={index} />
            ))}

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="sm:col-span-2 glass-card p-6 relative overflow-hidden"
            >
              <div className="grid grid-cols-3 gap-4 text-center relative z-10">
                {[
                  { value: "6+", label: "Years Experience" },
                  { value: "20+", label: "Projects Completed" },
                  { value: "100%", label: "Client Satisfaction" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="space-y-1"
                  >
                    <motion.p
                      className="text-3xl md:text-4xl font-bold gradient-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="text-gray-500 text-sm font-display">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-transparent to-cyan-500/5" />
            </motion.div>
          </div>
        </div>

        {/* Work Style Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8 md:p-10 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-4 gap-6 text-center relative z-10">
            {[
              { label: "Clear communication", value: "Direct, predictable updates" },
              { label: "Fast execution", value: "MVP to production-ready SaaS" },
              { label: "Long-term reliability", value: "Systems built to scale" },
              { label: "Practical approach", value: "Results over buzzwords" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="space-y-1"
              >
                <p className="text-primary-400 font-medium font-display">{item.label}</p>
                <p className="text-gray-400 text-sm">{item.value}</p>
              </motion.div>
            ))}
          </div>
          {/* Animated background line */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary-500 via-cyan-500 to-primary-500"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
