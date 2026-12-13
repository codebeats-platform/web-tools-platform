import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <h1 className="mx-auto max-w-4xl pb-5 text-4xl font-semibold text-white md:text-5xl">
              AI-driven tools for product teams
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg text-indigo-200/70">
              Our landing page template works on all devices, so you only have to set it up once, and get beautiful results forever.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#0" className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 sm:w-auto">
                Start Building -&gt;
              </a>
              <a href="#0" className="w-full rounded-lg border border-gray-700 bg-gray-800 px-5 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-700 sm:w-auto">
                Schedule Demo
              </a>
            </div>

            {/* <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
              <img src="/images/hero-image-01.jpg" alt="Hero preview" className="w-full object-cover opacity-85" />
            </div> */}
          </div>
        </section>

        {/* Workflows */}
        <section className="border-t border-gray-800/80 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="pb-2 text-sm font-medium text-indigo-400">Tailored Workflows</p>
              <h2 className="pb-4 text-3xl font-semibold text-white md:text-4xl">Map your product journey</h2>
              <p className="text-lg text-indigo-200/70">
                Simple and elegant interface to start collaborating with your team in minutes.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <a href="#0" className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-indigo-500/50">
                <img src="/images/workflow-01.png" alt="Workflow 01" className="mb-5 w-full rounded-xl object-cover" />
                <span className="mb-3 inline-block rounded-full bg-gray-800 px-3 py-1 text-xs text-indigo-300">Built-in Tools</span>
                <p className="text-sm text-indigo-200/70">
                  Streamline the product development flow with a content platform that's aligned across specs and insights.
                </p>
              </a>

              <a href="#0" className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-indigo-500/50">
                <img src="/images/workflow-02.png" alt="Workflow 02" className="mb-5 w-full rounded-xl object-cover" />
                <span className="mb-3 inline-block rounded-full bg-gray-800 px-3 py-1 text-xs text-indigo-300">Scale Instantly</span>
                <p className="text-sm text-indigo-200/70">
                  Streamline the product development flow with a content platform that's aligned across specs and insights.
                </p>
              </a>

              <a href="#0" className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 transition hover:border-indigo-500/50">
                <img src="/images/workflow-03.png" alt="Workflow 03" className="mb-5 w-full rounded-xl object-cover" />
                <span className="mb-3 inline-block rounded-full bg-gray-800 px-3 py-1 text-xs text-indigo-300">Tailored Flows</span>
                <p className="text-sm text-indigo-200/70">
                  Streamline the product development flow with a content platform that's aligned across specs and insights.
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-gray-800/80 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="pb-2 text-sm font-medium text-indigo-400">Advanced Controls</p>
              <h2 className="pb-4 text-3xl font-semibold text-white md:text-4xl">Built for modern product teams</h2>
              <p className="text-lg text-indigo-200/70">
                Open AI reads and understands your files, and with nothing more than a single line of feedback.
              </p>
            </div>

            <div className="mb-12 flex justify-center">
              <img src="/images/features.png" alt="Features" className="max-w-full rounded-2xl border border-gray-800" />
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Project Milestones</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Team Views</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Advanced Search</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Strategic Initiatives</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Flexible Workflows</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
              <div>
                <h3 className="mb-2 text-base font-semibold text-white">Unified Timeline</h3>
                <p className="text-sm text-indigo-200/70">Track progress across custom flows for your team with privacy and security.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-gray-800/80 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <h2 className="pb-4 text-3xl font-semibold text-white md:text-4xl">Don't take our word for it</h2>
              <p className="text-lg text-indigo-200/70">
                We provide tech-first solutions that empower decision-makers to build healthier workspaces.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-gray-800 bg-gray-900/50 p-5">
                <img src="/images/client-logo-01.svg" alt="Disney" className="mb-4 h-7" />
                <p className="mb-4 text-sm text-indigo-200/70">
                  "As a content creator, I was always on the lookout for a tool that could help me keep up with demand."
                </p>
                <div className="flex items-center gap-3">
                  <img src="/images/testimonial-01.jpg" alt="MaKayla P." className="h-9 w-9 rounded-full object-cover" />
                  <span className="text-sm font-medium text-gray-200">MaKayla P. · Disney</span>
                </div>
              </article>

              <article className="rounded-2xl border border-gray-800 bg-gray-900/50 p-5">
                <img src="/images/client-logo-02.svg" alt="Samsung" className="mb-4 h-7" />
                <p className="mb-4 text-sm text-indigo-200/70">
                  "I've tried several content generation tools, but this AI-driven tool is by far the best."
                </p>
                <div className="flex items-center gap-3">
                  <img src="/images/testimonial-02.jpg" alt="Andrew K." className="h-9 w-9 rounded-full object-cover" />
                  <span className="text-sm font-medium text-gray-200">Andrew K. · Samsung</span>
                </div>
              </article>

              <article className="rounded-2xl border border-gray-800 bg-gray-900/50 p-5">
                <img src="/images/client-logo-03.svg" alt="Rio" className="mb-4 h-7" />
                <p className="mb-4 text-sm text-indigo-200/70">
                  "Content creation used to be a bottleneck in our workflow, but not anymore. Very intuitive."
                </p>
                <div className="flex items-center gap-3">
                  <img src="/images/testimonial-03.jpg" alt="Lucy D." className="h-9 w-9 rounded-full object-cover" />
                  <span className="text-sm font-medium text-gray-200">Lucy D. · Rio</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-gray-800/80 py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <h2 className="pb-6 text-3xl font-semibold text-white md:text-4xl">Join the content-first platform</h2>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#0" className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 sm:w-auto">
                Start Building -&gt;
              </a>
              <a href="#0" className="w-full rounded-lg border border-gray-700 bg-gray-800 px-5 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-700 sm:w-auto">
                Schedule Demo
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 text-sm text-indigo-200/65">
          <div className="flex items-center gap-2">
            <img src="/images/logo.svg" alt="Logo" width="24" height="24" />
            <span>© Cruip.com</span>
          </div>
          <div className="flex gap-6">
            <a href="#0" className="hover:text-indigo-400">Features</a>
            <a href="#0" className="hover:text-indigo-400">Company</a>
            <a href="#0" className="hover:text-indigo-400">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;