"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const highlightStats = [
  {
    label: "Stack",
    value: "Next.js 13+ App Router",
  },
  {
    label: "Styling",
    value: "Tailwind CSS + custom tokens",
  },
  {
    label: "Motion",
    value: "Framer Motion choreographed",
  },
];

const motionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[2.5rem] border border-ash-100 bg-gradient-to-br from-ember-50 via-white to-ash-50 px-6 py-16 text-ash-900 shadow-xl shadow-ember-100/60 sm:px-10">
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, ease: "easeOut" }}
        variants={motionVariants}
        className="mx-auto flex max-w-3xl flex-col gap-6 text-center sm:text-left"
      >
        <span className="inline-flex items-center justify-center rounded-full bg-ember-100/70 px-4 py-1 text-xs font-medium uppercase tracking-wide text-ember-700">
          Echoes of Ember · App Router Ready
        </span>
        <div>
          <h1 className="text-4xl font-semibold text-ash-900 sm:text-5xl">
            Bootstrap a future-forward Next.js experience.
          </h1>
          <p className="mt-4 text-lg text-ash-600">
            Typed routes, opinionated linting, expressive Tailwind tokens, and
            Framer Motion animations—all wired together so you can ship usable
            interfaces without the heavy lift.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="https://nextjs.org/docs"
            className="inline-flex items-center justify-center rounded-full bg-ember-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-ember-300/40 transition hover:bg-ember-700"
          >
            Read the stack docs
          </Link>
          <Link
            href="https://tailwindcss.com/docs"
            className="inline-flex items-center justify-center rounded-full border border-ash-300 px-6 py-3 text-sm font-semibold text-ember-700 transition hover:border-ember-300 hover:text-ember-600"
          >
            Inspect design tokens
          </Link>
        </div>
      </motion.div>

      <motion.ul
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1, staggerChildren: 0.1 }}
        className="mt-12 grid gap-4 sm:grid-cols-3"
      >
        {highlightStats.map((item) => (
          <motion.li
            key={item.label}
            variants={motionVariants}
            className="rounded-3xl border border-ash-100/70 bg-white/70 px-4 py-5 text-sm font-medium text-ash-600 backdrop-blur"
          >
            <p className="text-xs uppercase tracking-wide text-ash-400">
              {item.label}
            </p>
            <p className="mt-1 text-base font-semibold text-ash-900">
              {item.value}
            </p>
          </motion.li>
        ))}
      </motion.ul>

      <div className="pointer-events-none absolute inset-x-0 bottom-[-80px] h-40 bg-gradient-to-t from-ember-200/30 to-transparent" />
    </section>
  );
}
