import { Hero } from "@/components/hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-smoke-50 px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <Hero />
        <section className="mt-12 rounded-2xl border border-ash-100 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-ash-900">
            What you&rsquo;ve got
          </h2>
          <ul className="mt-4 space-y-3 text-ash-700">
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span>
                <strong className="font-medium text-ash-900">Next.js 13+</strong>{" "}
                App Router with TypeScript and ESLint
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span>
                <strong className="font-medium text-ash-900">Tailwind CSS</strong>{" "}
                configured with custom color palette (ember, ash, smoke),
                typography tokens, and spacing
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span>
                <strong className="font-medium text-ash-900">Framer Motion</strong>{" "}
                installed and ready for declarative animations
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span>
                <strong className="font-medium text-ash-900">Prettier</strong>{" "}
                configured for consistent formatting
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-ember-500" />
              <span>
                <strong className="font-medium text-ash-900">
                  Global layout + metadata
                </strong>{" "}
                including SEO defaults, Open Graph, favicon, and web manifest
              </span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
