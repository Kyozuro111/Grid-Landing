// app/page.tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

export default function Page() {
  return (
    <>
      <Navbar />

      {/* ========== HERO ========== */}
      <section className="section relative overflow-hidden">
        <div className="glow" />
        {/* căn giữa toàn bộ hero */}
        <div className="container-grid text-center">
          <span className="badge">
            GRID — Global Research & Intelligence Directory
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-4"
          >
            The world’s largest network of intelligence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="mt-4 mx-auto max-w-3xl text-lg"
          >
            A query to the GRID is{' '}
            <span className="underline decoration-dashed decoration-[var(--teal)] underline-offset-4">
              split, routed, enriched
            </span>
            , then merged into the best answer — delivered through Sentient Chat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mt-6 flex justify-center gap-3"
          >
            <a
              className="btn btn-primary"
              href="https://chat.sentient.xyz/login?fromGrid"
              target="_blank"
              rel="noreferrer"
            >
              Try the GRID
            </a>
            <a
              className="btn"
              href="https://www.sentient.xyz/whitepaper"
              target="_blank"
              rel="noreferrer"
            >
              Whitepaper
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.28, duration: 0.55, ease: 'easeOut' }}
            className="hero-panel mt-10"
          >
            <Image
              src="/images/grid_network.png"
              alt="GRID network visualization"
              width={1600}
              height={900}
              priority
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section id="how" className="section">
        {/* căn giữa tiêu đề/đoạn, giữ nội dung bên trong căn trái cho dễ đọc */}
        <div className="container-grid text-center">
          <h2 className="mb-3">How the GRID works</h2>
          <p className="mx-auto max-w-3xl">
            Queries are classified then routed into expert workflows. For complex
            problems, the GRID recursively atomizes a query into smaller tasks
            and assigns the best model/agent/data for each step.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="hero-panel p-4"
            >
              <Image
                src="/images/grid_chat_workflow.png"
                alt="Workflow example"
                width={1200}
                height={800}
                className="h-auto w-full"
              />
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.05, duration: 0.45 }}
              className="space-y-4 text-left"
            >
              {[
                'Classify → pick the right workflow (research, search, writing…).',
                'Atomize → break into atomic tasks with a community-tuned prompt engine.',
                'Route → send each task to the best model/agent/data source.',
                'Merge → synthesize and cite results; stream to Sentient Chat.',
              ].map((t, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-white/10 bg-[#0f1723] p-4"
                >
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      {/* ========== ECONOMY ========== */}
      <section id="economy" className="section">
        <div className="container-grid text-center">
          <h2 className="mb-3">Economy: who funds open-source AGI?</h2>
          <p className="mx-auto max-w-3xl">
            Stake <b>$SENT</b> on models/agents you believe in. Usage revenue
            flows to what people actually use. Emissions are directed by the
            community.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="hero-panel mt-8 p-4"
          >
            <Image
              src="/images/grid_economy.png"
              alt="GRID economy"
              width={1600}
              height={900}
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* ========== ECOSYSTEM ========== */}
      <section id="ecosystem" className="section">
        <div className="container-grid text-center">
          <h2 className="mb-3">Ecosystem</h2>
          <p className="mx-auto max-w-3xl">
            100+ partners across agents, models, data, compute and verifiable
            AI — all plugged into the GRID and surfaced in Sentient Chat.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="hero-panel mt-8 p-4"
          >
            <Image
              src="/images/grid_participants.png"
              alt="GRID participants"
              width={1600}
              height={900}
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section id="faq" className="section">
        <div className="container-grid text-center">
          <h2 className="mb-6">FAQ</h2>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                q: 'What exactly is the GRID?',
                a: 'A coordination layer that routes, combines and supervises thousands of agents/models/data sources to deliver AGI-level results.',
              },
              {
                q: 'Is it open-source?',
                a: 'Yes. Research and protocol are open. Fingerprinting + OML ensure loyalty and monetizability while keeping models broadly open.',
              },
              {
                q: 'How do partners integrate?',
                a: 'Expose an API compliant with Sentient Agent spec or OpenAI Chat Completions. Streaming is recommended.',
              },
              {
                q: 'How are rewards distributed?',
                a: 'Based on real usage and community staking. Revenue shares and emissions are transparent on-chain.',
              },
            ].map(({ q, a }) => (
              <details
                key={q}
                className="rounded-xl border border-white/10 bg-[#0f1723] p-4 text-left open:bg-[#0f1828]"
              >
                <summary className="cursor-pointer select-none text-lg font-semibold">
                  {q}
                </summary>
                <p className="mt-2 text-[15px] text-[var(--muted)]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-white/5 py-10">
        <div className="container-grid flex flex-col items-center gap-2 text-sm text-[var(--muted)] md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Sentient — GRID</span>
          <div className="flex gap-4">
            <a href="#how">How it works</a>
            <a href="#economy">Economy</a>
            <a href="#ecosystem">Ecosystem</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </footer>
    </>
  );
}
