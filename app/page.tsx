'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { delay: d, duration: 0.55, ease: 'easeOut' } },
});

export default function Page() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="section relative overflow-hidden">
        <div className="glow" />
        <div className="container-grid text-center">
          <motion.span {...fadeUp(0.02)} className="eyebrow">
            GRID — Global Research &amp; Intelligence Directory
          </motion.span>

          <motion.h1 {...fadeUp(0.08)} className="hero-title mt-5">
            Introducing GRID: The world’s largest network of intelligence
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="lead mx-auto mt-6 max-w-3xl"
          >
            <b>GRID</b> (Global Research and Intelligence Directory) is a
            community-powered network of specialized agents, models, data, tools and compute —
            coordinated to deliver AGI-level results. A query is split, routed, enriched with
            search and domain data, then merged into the best result. The output reflects the
            work of thousands of open-source builders — not a closed team.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
              href="https://sentient.foundation/"
              target="_blank"
              rel="noreferrer"
            >
              Whitepaper
            </a>
          </motion.div>

          {/* Teaser video */}
          <motion.div
            {...fadeUp(0.32)}
            className="hero-panel video-shadow mx-auto mt-10 max-w-5xl overflow-hidden"
          >
            <video
              src="/videos/grid-teaser-4k.mp4"
              className="block h-auto w-full"
              controls
              playsInline
            />
          </motion.div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="section">
        <div className="container-grid text-center">
          <motion.h2 {...fadeUp(0.02)} className="mb-3">How the GRID works</motion.h2>

          <motion.p {...fadeUp(0.1)} className="mx-auto max-w-3xl">
            The GRID operates as a <b>distributed brain</b>. It splits your query into focused pieces,
            routes each piece to the most capable models, agents, or data sources,
            and merges the results into a single, high-fidelity response.
          </motion.p>
          <motion.p {...fadeUp(0.16)} className="mx-auto mt-3 max-w-3xl">
            For straightforward tasks, it runs <b>expert- and community-designed workflows</b> tailored
            to each use case (search → research → visualize → aggregate).
          </motion.p>
          <motion.p {...fadeUp(0.22)} className="mx-auto mt-3 max-w-3xl">
            For complex problems, the GRID <b>recursively atomizes</b> the question into atomic tasks
            and dispatches each to the best intelligence via a community-tuned prompt engine.
          </motion.p>

          <motion.a
            {...fadeUp(0.28)}
            href="https://www.sentient.xyz/blog/how-does-the-grid-orchestrate-intelligence"
            target="_blank"
            className="link mt-5 inline-block"
          >
            Read more: How Does the GRID Orchestrate Intelligence?
          </motion.a>

          <motion.div
            {...fadeUp(0.34)}
            className="hero-panel video-shadow mx-auto mt-8 max-w-5xl"
          >
            <video
              src="/videos/grid-work.mp4"
              className="block h-auto w-full"
              controls
              playsInline
            />
          </motion.div>
        </div>
      </section>

      {/* ================= ECONOMY ================= */}
      <section id="economy" className="section">
        <div className="container-grid text-center">
          <motion.h2 {...fadeUp(0.02)} className="mb-3">The economics of GRID</motion.h2>
          <motion.p {...fadeUp(0.1)} className="mx-auto max-w-3xl">
            GRID tackles the toughest hurdle for building open-source AI:
            <b> funding and monetization</b>.
            Sentient’s token economy fuels both network growth and community participation.
            Holders can stake <b>$SENT</b> on the artifacts they believe in. More stake directs a
            larger share of emissions to that artifact while stakers earn yield.
          </motion.p>
          <motion.p {...fadeUp(0.16)} className="mx-auto mt-3 max-w-3xl">
            Emission allocation is further influenced by globally recognized AI experts (reps)
            and weighted by real usage and revenue — ensuring rewards flow to projects that
            people actually use and value. This lets the community collectively fund and scale
            open-source AI simply by using and staking.
          </motion.p>

          <motion.div
            {...fadeUp(0.26)}
            className="hero-panel card-float mx-auto mt-8 max-w-5xl p-4"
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

      {/* ================= ECOSYSTEM ================= */}
      <section id="ecosystem" className="section">
        <div className="container-grid text-center">
          <motion.h2 {...fadeUp(0.02)} className="mb-3">Current GRID ecosystem</motion.h2>
          <motion.p {...fadeUp(0.1)} className="mx-auto max-w-3xl">
            The GRID now includes <b>110+ partners</b>: 50+ specialized agents, 50+ data providers,
            six AI models, and 10+ compute & verifiable-AI infrastructure providers — alongside
            Sentient-native products like Sentient Chat, Dobby, the Model Fingerprinting library,
            and Open Deep Search. Partners span web2 & web3 — from Napkin and Exa to Caldo, Kaito,
            Messari Co-Pilot, The Graph, and EigenLayer (launching the Dobby Judge).
          </motion.p>

          <motion.div
            {...fadeUp(0.22)}
            className="hero-panel card-fade mx-auto mt-8 max-w-6xl p-4"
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

      {/* ================= FAQ + FOOTER ================= */}
      <section id="faq" className="section pt-0">
        <div className="container-grid text-center">
          <h2 className="mb-6">FAQ</h2>

          <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {[
              {
                q: 'Is GRID open-source?',
                a: 'Yes. Research and protocol are open. Fingerprinting + OML ensure loyalty & monetizability while keeping models broadly open.',
              },
              {
                q: 'How do I integrate an agent?',
                a: 'Expose an API using Sentient Agent spec or OpenAI Chat Completions. Streaming is recommended.',
              },
              {
                q: 'Where do I try it?',
                a: 'Use Sentient Chat; your query is automatically routed across the GRID.',
              },
              {
                q: 'Where can I learn more?',
                a: 'Follow the blog & X for updates; discuss with the community in Discord.',
              },
            ].map(({ q, a }) => (
              <details key={q} className="faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10">
        <div className="container-grid flex flex-col items-center gap-3 text-sm text-[var(--muted)] md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Sentient — GRID</span>
          <div className="flex flex-wrap items-center gap-6">
            <a className="footlink" href="https://x.com/SentientAGI" target="_blank">X (Twitter)</a>
            <a className="footlink" href="https://discord.gg/sentientfoundation" target="_blank">Discord</a>
            <a className="footlink" href="https://sentient.foundation/" target="_blank">Whitepaper</a>
            <a className="footlink" href="https://www.sentient.xyz/blog" target="_blank">Blog</a>
            <a className="btn btn-primary" href="https://chat.sentient.xyz/login?fromGrid" target="_blank">Access the GRID</a>
          </div>
        </div>
      </footer>
    </>
  );
}
