import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Orbit,
  Gauge,
  Moon,
  Earth,
  Users,
  Shield,
  Star,
  Sparkles,
  ChevronRight,
  Activity,
  Cpu,
  Timer,
  Brain,
  Sun,
  Zap,
  Target,
  Play,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

const missionStages = [
  {
    id: 1,
    title: "Launch",
    icon: Rocket,
    short: "SLS lifts Orion off Earth.",
    detail:
      "The Artemis crew begins the journey on NASA's Space Launch System, pushing Orion beyond low Earth orbit.",
  },
  {
    id: 2,
    title: "Earth Orbit",
    icon: Orbit,
    short: "Systems check and orbital alignment.",
    detail:
      "Mission control verifies critical systems, crew health, and trajectory before the translunar journey continues.",
  },
  {
    id: 3,
    title: "Lunar Flyby",
    icon: Moon,
    short: "Orion swings around the Moon.",
    detail:
      "The crew reaches the Moon, flies around it, and sees the far side before heading deep into cislunar space.",
  },
  {
    id: 4,
    title: "Deep Space",
    icon: Star,
    short: "Human spaceflight farther than before.",
    detail:
      "Orion travels thousands of miles beyond the Moon's far side, testing human systems for future lunar missions.",
  },
  {
    id: 5,
    title: "Splashdown",
    icon: Target,
    short: "Re-entry and ocean landing.",
    detail:
      "Orion returns to Earth, re-enters the atmosphere at high speed, and splashes down to complete the mission.",
  },
];

const crew = [
  {
    name: "Reid Wiseman",
    role: "Commander",
    emoji: "🧑‍🚀",
    funFact: "Mission lead focused on keeping Orion and the crew operating as one team.",
    dayInSpace:
      "Starts with spacecraft checks, crew coordination, and mission updates from Earth.",
  },
  {
    name: "Victor Glover",
    role: "Pilot",
    emoji: "🚀",
    funFact: "Helps monitor spacecraft systems and supports navigation and operations.",
    dayInSpace:
      "Tracks performance dashboards, runs procedures, and assists with mission-critical tasks.",
  },
  {
    name: "Christina Koch",
    role: "Mission Specialist",
    emoji: "🌌",
    funFact: "Known for long-duration spaceflight experience and science-focused mission support.",
    dayInSpace:
      "Handles experiment timelines, observation windows, and onboard documentation.",
  },
  {
    name: "Jeremy Hansen",
    role: "Mission Specialist",
    emoji: "🌕",
    funFact: "Supports science, communication, and systems awareness during the lunar journey.",
    dayInSpace:
      "Moves between crew tasks, outreach moments, and monitoring spacecraft health.",
  },
];

const rocketParts = [
  { id: "core", name: "Core Stage", icon: "🧱" },
  { id: "boosters", name: "Boosters", icon: "⚡" },
  { id: "orion", name: "Orion Crew Module", icon: "🛰️" },
  { id: "escape", name: "Launch Abort System", icon: "🛡️" },
];

const futureMissions = [
  { name: "Artemis I", status: "Completed", year: "2022" },
  { name: "Artemis II", status: "Crewed lunar flyby", year: "Current Focus" },
  { name: "Artemis III", status: "Planned lunar landing era", year: "Next" },
  { name: "Mars", status: "Long-term future", year: "Ahead" },
];

function useMissionSimulation() {
  const missionLengthDays = 10;
  const totalSeconds = missionLengthDays * 24 * 60 * 60;
  const [elapsed, setElapsed] = useState(totalSeconds * 0.42);

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 900;
        return next > totalSeconds ? totalSeconds : next;
      });
    }, 1200);
    return () => clearInterval(id);
  }, [totalSeconds]);

  const progress = elapsed / totalSeconds;
  const missionDay = Math.min(missionLengthDays, Math.max(1, Math.ceil(progress * missionLengthDays)));
  const distanceEarth = Math.round(progress * 610000);
  const distanceMoon = Math.max(0, 384400 - Math.round(progress * 384400));
  const speed = 24750 + Math.round(Math.sin(progress * Math.PI * 3) * 1450);
  const radiation = (48 + Math.round(progress * 37)).toString();

  return {
    progress,
    missionDay,
    distanceEarth,
    distanceMoon,
    speed,
    radiation,
  };
}

export default function ArtemisLiveWebsite() {
  const { progress, missionDay, distanceEarth, distanceMoon, speed, radiation } = useMissionSimulation();
  const [selectedCrew, setSelectedCrew] = useState(crew[0]);
  const [assembledParts, setAssembledParts] = useState([]);
  const [gravity, setGravity] = useState([20]);
  const [sleepCycle, setSleepCycle] = useState([72]);
  const [radLevel, setRadLevel] = useState([40]);
  const [futureIndex, setFutureIndex] = useState([1]);
  const [moonHotspot, setMoonHotspot] = useState("south-pole");

  const currentStage = useMemo(() => {
    const index = Math.min(missionStages.length - 1, Math.floor(progress * missionStages.length));
    return missionStages[index];
  }, [progress]);

  const assemblyComplete = assembledParts.length === rocketParts.length;

  const togglePart = (partId) => {
    setAssembledParts((prev) =>
      prev.includes(partId) ? prev.filter((p) => p !== partId) : [...prev, partId]
    );
  };

  const fatigueScore = Math.max(5, Math.round((100 - sleepCycle[0]) * 0.75 + (100 - gravity[0]) * 0.2));
  const bodyStress = Math.min(100, Math.round(radLevel[0] * 0.7 + fatigueScore * 0.5));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.16),transparent_25%),radial-gradient(circle_at_20%_80%,rgba(56,189,248,0.12),transparent_20%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(2,6,23,0.4),rgba(2,6,23,0.95))]" />
      </div>

      <header className="relative border-b border-white/10 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-2">
              <Rocket className="h-5 w-5 text-cyan-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Artemis Live</p>
              <h1 className="text-lg font-semibold">Journey to the Moon</h1>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Badge className="border-green-400/30 bg-green-400/10 text-green-300 hover:bg-green-400/10">
              Mission Active
            </Badge>
            <Badge variant="outline" className="border-white/15 text-slate-300">
              Day {missionDay} of 10
            </Badge>
          </div>
        </div>
      </header>

      <main className="relative">
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/25 bg-fuchsia-400/10 px-4 py-1.5 text-sm text-fuchsia-200"
            >
              <Sparkles className="h-4 w-4" />
              Follow humanity's next giant leap
            </motion.div>

            <div className="space-y-4">
              <h2 className="max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl">
                A live mission tracker that feels like a game, a story, and a space classroom.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Track Orion between Earth and the Moon, unlock astronaut stories, build the rocket,
                and explore what happens to the human body in space.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                <Play className="mr-2 h-4 w-4" /> Start Mission
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10">
                Explore Timeline
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Distance from Earth", value: `${distanceEarth.toLocaleString()} mi`, icon: Earth },
                { label: "Distance to Moon", value: `${distanceMoon.toLocaleString()} km`, icon: Moon },
                { label: "Current Speed", value: `${speed.toLocaleString()} mph`, icon: Gauge },
                { label: "Radiation Index", value: radiation, icon: Shield },
              ].map((item) => (
                <Card key={item.label} className="rounded-3xl border-white/10 bg-white/5 shadow-2xl shadow-cyan-950/10 backdrop-blur">
                  <CardContent className="p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <item.icon className="h-5 w-5 text-cyan-300" />
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Live</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{item.value}</div>
                    <div className="mt-1 text-sm text-slate-400">{item.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <Card className="relative overflow-hidden rounded-[2rem] border-white/10 bg-slate-900/70 shadow-[0_0_80px_-12px_rgba(34,211,238,0.22)] backdrop-blur">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-white">Live Mission Tracker</CardTitle>
                  <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/10">
                    {currentStage.title}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.8),rgba(2,6,23,0.98))]">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <span
                      key={i}
                      className="absolute h-1 w-1 rounded-full bg-white/80"
                      style={{
                        left: `${(i * 13) % 100}%`,
                        top: `${(i * 19) % 100}%`,
                        opacity: (i % 5) / 5 + 0.2,
                        transform: `scale(${(i % 3) + 0.7})`,
                      }}
                    />
                  ))}

                  <div className="absolute bottom-10 left-10 flex flex-col items-center gap-2">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#60a5fa,#1d4ed8_65%,#0f172a)] shadow-[0_0_40px_rgba(96,165,250,0.35)]" />
                    <span className="text-sm text-slate-300">Earth</span>
                  </div>

                  <div className="absolute right-12 top-12 flex flex-col items-center gap-2">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#f8fafc,#cbd5e1_55%,#64748b)] shadow-[0_0_30px_rgba(226,232,240,0.25)]" />
                    <span className="text-sm text-slate-300">Moon</span>
                  </div>

                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M18,78 C36,46 56,34 82,20"
                      fill="none"
                      stroke="rgba(34,211,238,0.35)"
                      strokeWidth="0.4"
                      strokeDasharray="2 2"
                    />
                  </svg>

                  <motion.div
                    className="absolute"
                    animate={{
                      left: `${18 + progress * 64}%`,
                      top: `${78 - progress * 55}%`,
                    }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  >
                    <button className="group relative -translate-x-1/2 -translate-y-1/2">
                      <div className="absolute inset-0 animate-ping rounded-full bg-fuchsia-400/30" />
                      <div className="relative rounded-full border border-fuchsia-300/40 bg-fuchsia-400/20 p-3 backdrop-blur">
                        <Rocket className="h-5 w-5 rotate-45 text-fuchsia-200" />
                      </div>
                      <div className="absolute left-1/2 top-full mt-3 hidden -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-900/90 px-3 py-2 text-left text-xs text-slate-200 shadow-xl group-hover:block">
                        <div className="font-semibold text-white">Orion</div>
                        <div>Day {missionDay} of 10</div>
                        <div>{speed.toLocaleString()} mph</div>
                      </div>
                    </button>
                  </motion.div>

                  <div className="absolute left-5 right-5 top-5 rounded-2xl border border-white/10 bg-slate-900/60 p-4 backdrop-blur">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-400">Mission Progress</span>
                      <span className="font-medium text-cyan-300">{Math.round(progress * 100)}%</span>
                    </div>
                    <Progress value={progress * 100} className="h-2 bg-slate-800" />
                    <div className="mt-3 text-sm text-slate-300">{currentStage.short}</div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["Current Stage", currentStage.title],
                    ["Mission Day", `${missionDay} / 10`],
                    ["Status", "Nominal trajectory"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</div>
                      <div className="mt-2 text-lg font-semibold text-white">{value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:py-12">
          <div className="mb-6 flex items-center gap-3">
            <Orbit className="h-5 w-5 text-cyan-300" />
            <h3 className="text-2xl font-bold">Mission Story Mode</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-5">
            {missionStages.map((stage, index) => {
              const active = progress * missionStages.length >= index;
              return (
                <motion.div key={stage.id} whileHover={{ y: -6 }}>
                  <Card className={`h-full rounded-3xl border ${active ? "border-cyan-400/30 bg-cyan-400/10" : "border-white/10 bg-white/5"}`}>
                    <CardContent className="p-5">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950/50">
                        <stage.icon className={`h-6 w-6 ${active ? "text-cyan-300" : "text-slate-400"}`} />
                      </div>
                      <div className="text-lg font-semibold text-white">{stage.title}</div>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{stage.detail}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-12">
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-fuchsia-300" />
                <CardTitle className="text-2xl">Meet the Crew</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {crew.map((member) => (
                  <button
                    key={member.name}
                    onClick={() => setSelectedCrew(member)}
                    className={`rounded-3xl border p-4 text-left transition ${selectedCrew.name === member.name ? "border-fuchsia-400/40 bg-fuchsia-400/10" : "border-white/10 bg-slate-900/60 hover:bg-white/5"}`}
                  >
                    <div className="text-3xl">{member.emoji}</div>
                    <div className="mt-3 font-semibold text-white">{member.name}</div>
                    <div className="text-sm text-slate-400">{member.role}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/60 backdrop-blur">
            <CardContent className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCrew.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-5xl">{selectedCrew.emoji}</div>
                      <h4 className="mt-3 text-3xl font-bold text-white">{selectedCrew.name}</h4>
                      <p className="text-fuchsia-200">{selectedCrew.role}</p>
                    </div>
                    <Badge className="border-white/15 bg-white/5 text-slate-200 hover:bg-white/5">
                      Crew Profile
                    </Badge>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="mb-2 text-sm uppercase tracking-[0.25em] text-slate-500">Fun Fact</div>
                      <p className="leading-7 text-slate-200">{selectedCrew.funFact}</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <div className="mb-2 text-sm uppercase tracking-[0.25em] text-slate-500">Day in Space</div>
                      <p className="leading-7 text-slate-200">{selectedCrew.dayInSpace}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[1fr_1fr] lg:py-12">
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-cyan-300" />
                <CardTitle className="text-2xl">Build the Rocket</CardTitle>
              </div>
              <p className="text-slate-400">Tap each part to assemble your Artemis launch stack.</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {rocketParts.map((part) => {
                  const active = assembledParts.includes(part.id);
                  return (
                    <button
                      key={part.id}
                      onClick={() => togglePart(part.id)}
                      className={`rounded-3xl border p-4 text-left transition ${active ? "border-cyan-400/40 bg-cyan-400/10" : "border-white/10 bg-slate-900/70 hover:bg-white/5"}`}
                    >
                      <div className="text-3xl">{part.icon}</div>
                      <div className="mt-2 font-semibold text-white">{part.name}</div>
                      <div className="mt-2 text-sm text-slate-400">{active ? "Attached" : "Tap to add"}</div>
                    </button>
                  );
                })}
              </div>
              <Progress value={(assembledParts.length / rocketParts.length) * 100} className="h-3 bg-slate-800" />
              {assemblyComplete && (
                <div className="rounded-3xl border border-green-400/30 bg-green-400/10 p-4 text-green-200">
                  <div className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4" /> Launch stack complete</div>
                  <div className="mt-1 text-sm text-green-100/80">Your rocket is ready to send Orion on its lunar mission.</div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/60">
            <CardContent className="flex h-full min-h-[420px] items-center justify-center p-6">
              <div className="relative flex h-full w-full items-end justify-center rounded-[1.5rem] border border-white/10 bg-[linear-gradient(to_top,rgba(15,23,42,0.95),rgba(30,41,59,0.6))] p-8">
                <div className="absolute inset-x-0 bottom-0 h-20 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.25),transparent_60%)]" />
                <div className="relative flex flex-col items-center">
                  {assembledParts.includes("escape") && <div className="mb-1 h-10 w-6 rounded-t-full bg-orange-200" />}
                  {assembledParts.includes("orion") && <div className="mb-1 h-16 w-12 rounded-t-3xl bg-slate-200" />}
                  {assembledParts.includes("core") && <div className="mb-1 h-40 w-16 rounded-md bg-gradient-to-b from-slate-100 to-slate-400" />}
                  <div className="flex gap-2">
                    {assembledParts.includes("boosters") && <div className="h-32 w-5 rounded-md bg-slate-300" />}
                    {assembledParts.includes("core") && <div className="h-32 w-20 rounded-md bg-slate-500 opacity-0" />}
                    {assembledParts.includes("boosters") && <div className="h-32 w-5 rounded-md bg-slate-300" />}
                  </div>
                  {assemblyComplete && (
                    <motion.div
                      initial={{ opacity: 0, scaleY: 0.4 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      className="origin-top"
                    >
                      <div className="mt-2 h-24 w-10 rounded-b-full bg-gradient-to-b from-yellow-200 via-orange-400 to-transparent blur-sm" />
                    </motion.div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-12">
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Brain className="h-5 w-5 text-fuchsia-300" />
                <CardTitle className="text-2xl">Space Science Lab</CardTitle>
              </div>
              <p className="text-slate-400">Play with the conditions of space and watch how the human body reacts.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">Gravity</span>
                  <span className="text-cyan-300">{gravity[0]}%</span>
                </div>
                <Slider value={gravity} onValueChange={setGravity} max={100} step={1} />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">Sleep Quality</span>
                  <span className="text-cyan-300">{sleepCycle[0]}%</span>
                </div>
                <Slider value={sleepCycle} onValueChange={setSleepCycle} max={100} step={1} />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">Radiation Exposure</span>
                  <span className="text-cyan-300">{radLevel[0]}%</span>
                </div>
                <Slider value={radLevel} onValueChange={setRadLevel} max={100} step={1} />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/60">
            <CardContent className="space-y-4 p-6">
              {[
                { label: "Fatigue Score", value: fatigueScore, icon: Timer },
                { label: "Body Stress", value: bodyStress, icon: Activity },
                { label: "Shielding Need", value: Math.min(100, radLevel[0] + 12), icon: Shield },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-200">
                      <stat.icon className="h-4 w-4 text-fuchsia-300" />
                      <span>{stat.label}</span>
                    </div>
                    <span className="font-semibold text-white">{stat.value}%</span>
                  </div>
                  <Progress value={stat.value} className="h-2 bg-slate-800" />
                </div>
              ))}
              <div className="rounded-3xl border border-cyan-400/25 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-100">
                Lower gravity can change muscle use, radiation can increase stress on the body, and disrupted sleep may affect performance and decision-making.
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[1fr_1fr] lg:py-12">
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-cyan-300" />
                <CardTitle className="text-2xl">Moon Explorer Mode</CardTitle>
              </div>
              <p className="text-slate-400">Pick a destination and preview why it matters for future missions.</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex gap-3">
                <Button
                  variant={moonHotspot === "south-pole" ? "default" : "outline"}
                  onClick={() => setMoonHotspot("south-pole")}
                  className={moonHotspot === "south-pole" ? "rounded-2xl bg-cyan-400 text-slate-950 hover:bg-cyan-300" : "rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10"}
                >
                  South Pole
                </Button>
                <Button
                  variant={moonHotspot === "far-side" ? "default" : "outline"}
                  onClick={() => setMoonHotspot("far-side")}
                  className={moonHotspot === "far-side" ? "rounded-2xl bg-cyan-400 text-slate-950 hover:bg-cyan-300" : "rounded-2xl border-white/15 bg-white/5 text-white hover:bg-white/10"}
                >
                  Far Side
                </Button>
              </div>
              <div className="flex items-center justify-center rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-10">
                <div className="relative h-64 w-64 rounded-full bg-[radial-gradient(circle_at_35%_35%,#f8fafc,#cbd5e1_55%,#64748b)] shadow-[0_0_70px_-10px_rgba(226,232,240,0.2)]">
                  <button
                    onClick={() => setMoonHotspot("south-pole")}
                    className={`absolute left-1/2 top-[82%] h-4 w-4 -translate-x-1/2 rounded-full ${moonHotspot === "south-pole" ? "bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.9)]" : "bg-slate-700"}`}
                  />
                  <button
                    onClick={() => setMoonHotspot("far-side")}
                    className={`absolute right-[15%] top-[35%] h-4 w-4 rounded-full ${moonHotspot === "far-side" ? "bg-fuchsia-300 shadow-[0_0_20px_rgba(217,70,239,0.9)]" : "bg-slate-700"}`}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-slate-900/60">
            <CardContent className="p-6">
              {moonHotspot === "south-pole" ? (
                <div className="space-y-4">
                  <Badge className="border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/10">South Pole Zone</Badge>
                  <h4 className="text-3xl font-bold text-white">Future landing hotspot</h4>
                  <p className="leading-8 text-slate-300">
                    The lunar south pole is exciting because it may offer access to water ice and long-term exploration opportunities.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Badge className="border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300 hover:bg-fuchsia-400/10">Far Side View</Badge>
                  <h4 className="text-3xl font-bold text-white">The hidden face of the Moon</h4>
                  <p className="leading-8 text-slate-300">
                    Orion will help humans experience the far side perspective, a powerful milestone for deep-space navigation and exploration.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-12">
          <Card className="rounded-[2rem] border-white/10 bg-slate-900/60">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Gauge className="h-5 w-5 text-cyan-300" />
                <CardTitle className="text-2xl">Mission Control Dashboard</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Velocity", value: `${speed.toLocaleString()} mph`, icon: Zap },
                { label: "Trajectory", value: "Stable", icon: Orbit },
                { label: "Crew Status", value: "Nominal", icon: Users },
                { label: "Power Systems", value: "98%", icon: Sun },
              ].map((panel) => (
                <div key={panel.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <panel.icon className="h-4 w-4 text-cyan-300" />
                    <Info className="h-4 w-4 text-slate-500" />
                  </div>
                  <div className="text-sm text-slate-400">{panel.label}</div>
                  <div className="mt-1 text-xl font-bold text-white">{panel.value}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-fuchsia-300" />
                <CardTitle className="text-2xl">Future Missions Preview</CardTitle>
              </div>
              <p className="text-slate-400">Slide through the roadmap from Artemis to Mars.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <Slider value={futureIndex} onValueChange={setFutureIndex} min={0} max={3} step={1} />
              <div className="grid gap-3">
                {futureMissions.map((mission, idx) => (
                  <div
                    key={mission.name}
                    className={`rounded-3xl border p-4 transition ${futureIndex[0] === idx ? "border-fuchsia-400/40 bg-fuchsia-400/10" : "border-white/10 bg-slate-900/60"}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="font-semibold text-white">{mission.name}</div>
                        <div className="text-sm text-slate-400">{mission.status}</div>
                      </div>
                      <Badge variant="outline" className="border-white/15 text-slate-300">{mission.year}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="relative border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-lg font-semibold text-white">Artemis Live</div>
            <p className="text-sm text-slate-400">Follow humanity's journey to the Moon — live, interactive, and unforgettable.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Designed for younger explorers</span>
            <ChevronRight className="h-4 w-4" />
            <span>Built for vibe-coded storytelling</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
