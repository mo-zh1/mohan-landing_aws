import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Database,
  Layers3,
  BrainCircuit,
  Mountain,
  BarChart3,
  Cpu,
  ChevronRight,
  Check,
  Sparkles,
  GitBranch,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto w-full max-w-7xl px-6 md:px-8">{children}</div>
);

const SectionHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) => (
  <div className="max-w-3xl">
    {eyebrow ? <div className="mb-4 text-xs uppercase tracking-[0.24em] text-zinc-500">{eyebrow}</div> : null}
    <h2 className="text-3xl font-medium tracking-tight text-white md:text-5xl">{title}</h2>
    {description ? <p className="mt-5 text-base leading-7 text-zinc-400 md:text-lg">{description}</p> : null}
  </div>
);

const Panel = ({
  label,
  title,
  height = 'h-64',
  subtle = false,
}: {
  label?: string;
  title?: string;
  height?: string;
  subtle?: boolean;
}) => (
  <div
    className={`rounded-3xl border border-zinc-800 ${
      subtle ? 'bg-zinc-950/60' : 'bg-zinc-950'
    } ${height}`}
  >
    <div className="flex h-full flex-col justify-between p-6">
      <div className="space-y-2">
        {label ? (
          <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">{label}</div>
        ) : null}
        {title ? <div className="text-sm font-medium text-zinc-200">{title}</div> : null}
      </div>

      {/* Intentionally empty content area for future visuals */}
      <div className="flex-1" />
    </div>
  </div>
);

const Metric = ({ value, label }: { value: string; label: string }) => (
  <Card className="rounded-3xl border-zinc-800 bg-zinc-950 shadow-none">
    <CardContent className="p-6">
      <div className="text-3xl font-medium tracking-tight text-white">{value}</div>
      <div className="mt-3 text-sm leading-6 text-zinc-400">{label}</div>
    </CardContent>
  </Card>
);

const Feature = ({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) => (
  <Card className="h-full rounded-3xl border-zinc-800 bg-zinc-950 shadow-none">
    <CardContent className="p-6">
      <div className="mb-5 inline-flex rounded-2xl border border-zinc-800 bg-black p-2.5 text-zinc-300">{icon}</div>
      <div className="text-lg font-medium text-white">{title}</div>
      <p className="mt-3 text-sm leading-6 text-zinc-400">{text}</p>
    </CardContent>
  </Card>
);

const PersonCard = ({ name, role, text }: { name: string; role: string; text: string }) => (
  <Card className="h-full rounded-3xl border-zinc-800 bg-zinc-950 shadow-none">
    <CardContent className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-base font-medium text-white">{name}</div>
          <div className="mt-2 text-sm text-zinc-400">{role}</div>
        </div>
        <div className="rounded-full border border-zinc-800 bg-black/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
          Team
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-zinc-500">{text}</p>
    </CardContent>
  </Card>
);

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-sm text-zinc-400 transition hover:text-white">
    {children}
  </a>
);

export default function MohanLanding() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_24%)]" />
      <div className="relative">
        <header className="sticky top-0 z-40 border-b border-white/5 bg-black/70 backdrop-blur-xl">
          <Container>
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-sm font-semibold text-white">
                  M
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Mohan Technologies</div>
                  <div className="text-xs text-zinc-500">Generative probabilistic subsurface world model</div>
                </div>
              </div>
              <nav className="hidden items-center gap-8 md:flex">
                <NavLink href="#problem">Problem</NavLink>
                <NavLink href="#solution">Solution</NavLink>
                <NavLink href="#architecture">Architecture</NavLink>
                <NavLink href="#team">Team</NavLink>
              </nav>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="hidden rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 hover:bg-zinc-900 md:inline-flex">
                  Contact
                </Button>
                <Button className="rounded-xl bg-white text-black hover:bg-zinc-200">Request pilot</Button>
              </div>
            </div>
          </Container>
        </header>

        <section className="pb-20 pt-20 md:pb-28 md:pt-28">
          <Container>
            <div className="grid items-start gap-14 lg:grid-cols-[1.02fr_0.98fr]">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Badge variant="outline" className="mb-6 rounded-full border-zinc-800 bg-zinc-950 px-3 py-1 text-[11px] tracking-[0.2em] text-zinc-400">
                  PORPHYRY COPPER EXPLORATION
                </Badge>
                <h1 className="max-w-4xl text-5xl font-medium tracking-tight text-white md:text-7xl md:leading-[0.98]">
                  Given the same data, Mohan builds a better subsurface model than any existing tool.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg">
                  Mohan Technologies builds the world's best generative subsurface world model for porphyry copper exploration — a system that fuses real drillhole data, physics-constrained generative modeling, and captured expert geological reasoning to produce probabilistic 3D subsurface models that are fundamentally better than anything available today.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button className="group rounded-xl bg-white px-5 text-black hover:bg-zinc-200">
                    Explore platform
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Button>
                  <Button variant="outline" className="rounded-xl border-zinc-800 bg-zinc-950 px-5 text-zinc-100 hover:bg-zinc-900">
                    Technical overview
                  </Button>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 text-xs text-zinc-400">
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1.5">
                    <Check className="h-3.5 w-3.5" />
                    Real drillhole data
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1.5">
                    <Mountain className="h-3.5 w-3.5" />
                    Physics-constrained priors
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1.5">
                    <BrainCircuit className="h-3.5 w-3.5" />
                    Captured expert reasoning
                  </div>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  <Metric value="Hard" label="Real drillhole data is treated as hard constraints that valid models must honor" />
                  <Metric value="Soft" label="Expert geological reasoning is encoded as soft probabilistic guidance" />
                  <Metric value="3D" label="Outputs are probabilistic 3D subsurface models rather than a single interpretation" />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                <div className="space-y-4">
                  <Panel label="Product" title="Probabilistic subsurface model workspace" height="h-[360px]" />
                  <div className="grid gap-4 md:grid-cols-2">
                    <Panel label="Drill sequence optimization" title="Candidate drill location ranking" height="h-44" subtle />
                    <Panel label="Mine development" title="Uncertainty maps and decision outputs" height="h-44" subtle />
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        <section id="problem" className="border-y border-zinc-900 bg-zinc-950/40 py-20 md:py-28">
          <Container>
            <SectionHeader
              eyebrow="Problem"
              title="Exploration decisions are made using incomplete information about the subsurface"
              description="When drillholes have been sunk and data exists, the industry's standard tool for building subsurface models is Leapfrog — a manual interpolation approach where geologists set parameters by intuition and experience. The output is a deterministic model: one interpretation of what the subsurface looks like."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <Feature icon={<Database className="h-4 w-4" />} title="No uncertainty quantification" text="You get one model, not a probability distribution. You cannot know how confident to be in any given interpretation." />
              <Feature icon={<Mountain className="h-4 w-4" />} title="No physical consistency" text="Interpolation does not enforce geological laws. The resulting model may be statistically smooth but geologically implausible." />
              <Feature icon={<BrainCircuit className="h-4 w-4" />} title="No systematic integration of expert knowledge" text="The geologist's intuition shapes the parameters, but this reasoning is never made explicit or reproducible." />
            </div>
          </Container>
        </section>

        <section id="solution" className="py-20 md:py-28">
          <Container>
            <SectionHeader
              eyebrow="Solution"
              title="A generative probabilistic subsurface world model"
              description="Mohan builds a generative probabilistic subsurface world model that fuses three sources of information. The output is not a single best guess model. It is a probability distribution over plausible subsurface architectures — tens of thousands of geologically valid models consistent with the available data."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <Feature icon={<Database className="h-4 w-4" />} title="Real drillhole data" text="Treated as hard constraints that any valid model must honor." />
              <Feature icon={<Mountain className="h-4 w-4" />} title="Physics-constrained synthetic priors" text="A generative model trained on synthetic porphyry copper systems consistent with geological formation laws, providing the best possible prior over subsurface architecture." />
              <Feature icon={<BrainCircuit className="h-4 w-4" />} title="Captured expert reasoning" text="Geological knowledge encoded as soft constraints via LLM reasoning, integrating how expert geologists interpret data rather than just what they conclude." />
            </div>
            <div className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-white">
                <Sparkles className="h-4 w-4 text-zinc-300" />
                Model outputs
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {[
                  'Compute per-voxel copper grade estimates and their variance',
                  'Quantify uncertainty at every point in the subsurface',
                  'Optimize drilling sequences to reduce total holes needed',
                  'Guide mine development decisions with calibrated confidence intervals',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-zinc-800 bg-black/60 p-4 text-sm leading-6 text-zinc-400">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="architecture" className="border-y border-zinc-900 bg-zinc-950/40 py-20 md:py-28">
          <Container>
            <SectionHeader
              eyebrow="Technical architecture"
              title="Three components that work together"
              description="Mohan's technical system has three components that work together: a Physics-Constrained Synthetic Data Generator, a Diffusion-Based Generative Subsurface Model, and Drill Sequence Optimization."
            />
            <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
              <Panel label="Overview" title="Synthetic generator → diffusion model → drill sequence optimization" height="h-[420px]" />
              <div className="grid gap-4">
                <Panel label="Component 1" title="Physics-Constrained Synthetic Data Generator" height="h-[128px]" subtle />
                <Panel label="Component 2" title="Diffusion-Based Generative Subsurface Model" height="h-[128px]" subtle />
                <Panel label="Component 3" title="Drill Sequence Optimization" height="h-[128px]" subtle />
              </div>
            </div>
          </Container>
        </section>

        <section className="py-20 md:py-28">
          <Container>
            <div className="mb-8 flex items-center gap-3 overflow-x-auto pb-2 text-sm text-zinc-500">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5">
                <GitBranch className="h-3.5 w-3.5" />
                Exploration workflow
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5">
                <Layers3 className="h-3.5 w-3.5" />
                Probabilistic modeling
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5">
                <BarChart3 className="h-3.5 w-3.5" />
                Mine development decisions
              </div>
            </div>
            <SectionHeader
              eyebrow="Mine lifecycle"
              title="Two value delivery points"
              description="Mohan delivers value in both exploration and drilling, and in mine development and production."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <Card className="rounded-3xl border-zinc-800 bg-zinc-950 shadow-none">
                <CardContent className="p-6">
                  <div className="text-lg font-medium text-white">Phase A — Exploration & Drilling</div>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">Optimize drill sequencing, reduce total holes needed, and shorten time to resource definition.</p>
                  <div className="mt-6 h-32 rounded-2xl border border-zinc-800 bg-black/60" />
                </CardContent>
              </Card>
              <Card className="rounded-3xl border-zinc-800 bg-zinc-950 shadow-none">
                <CardContent className="p-6">
                  <div className="text-lg font-medium text-white">Phase B — Mine Development & Production</div>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">Guide mine development decisions with calibrated confidence intervals, uncertainty maps, and better ore body delineation.</p>
                  <div className="mt-6 h-32 rounded-2xl border border-zinc-800 bg-black/60" />
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>

        <section className="border-y border-zinc-900 bg-zinc-950/40 py-20 md:py-28">
          <Container>
            <SectionHeader
              eyebrow="What this delivers"
              title="Better model, better decisions"
              description="With a distribution of subsurface models, Mohan can quantify uncertainty at every point in the subsurface, compute per-voxel grade estimates and variance, optimize drilling sequences, and guide mine development decisions."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <Feature icon={<Layers3 className="h-4 w-4" />} title="Probability distribution" text="Not a single best guess, but tens of thousands of geologically valid models consistent with available data." />
              <Feature icon={<Cpu className="h-4 w-4" />} title="Drill sequence optimization" text="Generate model samples, score candidate locations, and prioritize where to learn the most." />
              <Feature icon={<BarChart3 className="h-4 w-4" />} title="Mine development decisions" text="Use calibrated confidence intervals and uncertainty maps for downstream planning." />
            </div>
          </Container>
        </section>

        <section id="team" className="py-20 md:py-28">
          <Container>
            <SectionHeader
              eyebrow="Team"
              title="Core team and advisor team"
              description="The company document defines a five-person core team and an advisor team spanning geology, AI reasoning, commercialization, and go-to-market strategy."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <PersonCard name="Chance Jiajie Li" role="CEO / CTO" text="Company strategy and operations, investor relations, VLM Shadowing pipeline architecture, expert reasoning capture, and commercial partnerships." />
              <PersonCard name="Hongze Bo" role="Chief Scientist" text="Physics-constrained synthetic data generator design and validation, geological domain authority for model architecture, and client-facing geological credibility." />
              <PersonCard name="Evie Mo" role="Chief Product Officer" text="Product positioning and design for go-to-market, client-facing product narratives and interfaces, and product experience from first client contact through delivery." />
              <PersonCard name="Zhenze Mo" role="Engineering Lead" text="Engineering execution and technical infrastructure underlying Mohan's modeling and analysis platform." />
              <PersonCard name="Xingjian Bai" role="Technical Expert" text="Diffusion model architecture design and training, physics-constrained generative model development, and core ML research execution." />
            </div>
            <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
              <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">Advisor team</div>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-300">
                {['Oliver Jagoutz — Scientific Director (in negotiation)', 'Hervé Rezeau — Geology Advisor', 'Kent Larson — Strategic Advisor', 'Ao Qu — AI Reasoning Advisor', 'Paul Liang — AI Research Advisor', 'Jinhua Zhao — GTM & Strategy Advisor', 'Honghao Deng — Commercialization Advisor'].map((item) => (
                  <div key={item} className="rounded-full border border-zinc-800 bg-black/60 px-4 py-2">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="border-y border-zinc-900 bg-zinc-950/40 py-20 md:py-28">
          <Container>
            <div className="rounded-[28px] border border-zinc-800 bg-zinc-950 px-6 py-10 md:px-10 md:py-12">
              <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-zinc-500">Next</div>
                  <h3 className="mt-4 text-3xl font-medium tracking-tight text-white md:text-4xl">
                    Continue building the product surfaces
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
                    The structure now follows the company document more closely. The next step is to replace visual panels with actual product visuals, geological outputs, benchmark figures, and system diagrams.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button className="group rounded-xl bg-white px-5 text-black hover:bg-zinc-200">
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="rounded-xl border-zinc-800 bg-zinc-950 px-5 text-zinc-100 hover:bg-zinc-900">
                    Export
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </div>
  );
}
