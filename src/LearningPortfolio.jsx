import { ArrowLeft } from "lucide-react";
import { RevealOnScroll } from "./components/RevealOnScroll";
import { StarsBackground } from "./components/StarsBackground";
import { Footer } from "./components/Footer";
import design1Img from "./images/4p03/design1-alert-system.png";
import design2Img from "./images/4p03/design2-reel-system.png";

const homeLink = import.meta.env.BASE_URL;

const navLinks = [
    { href: "#problem", label: "Problem" },
    { href: "#journey", label: "Journey" },
    { href: "#designs", label: "Designs" },
    { href: "#evidence", label: "Evidence" },
    { href: "#contributions", label: "My Role" },
    { href: "#reflection", label: "Reflection" },
];

const objectives = [
    { metric: "10% → <5%", text: "of transfers involving at least one line or tube removal, by Dec 2028" },
    { metric: "≥ 22 lines", text: "accommodated, compared with an 18-line reference, by Oct 2027" },
    { metric: "10 s → ≤ 7 s", text: "to access a line without disturbing the lines beside it, by Oct 2027" },
    { metric: "≤ 5 min", text: "transfers with no added delays (baseline: 30-min delays in 67.3% of transfers), by Dec 2027", cite: 4 },
    { metric: "12 → ≤ 8 min", text: "spent managing patient lines per case, by Oct 2027" },
];

const journey = [
    { stage: "Milestone 0", title: "Forming the team", text: "Set roles, expectations and a conflict plan for a five-person team. I took on submitting our documents." },
    { stage: "Milestone 1", title: "Diagnosing the problem", text: "Interviewed our Community Partner, wrote the problem statement and aim statements, and built a QFD, a Gantt chart and a Lean Canvas to frame the opportunity." },
    { stage: "Milestone 2", title: "Two different alternatives", text: "Developed an electronic alert system and a mechanical wire management system, then built the first economic model comparing both against the status quo." },
    { stage: "Design Review 2", title: "Community Partner feedback", text: "Dr. Olufemi told us a 10-second alert was far too slow (target became 1 second), suggested a Y-shaped clip to route lines from the upper and lower body, and flagged the airway as a line to leave out." },
    { stage: "Consulting Report", title: "Evidence and decision-making", text: "Ran process simulations and benchmarks, finished the economic and sensitivity analysis, and recommended Design 2 with a staged implementation plan." },
    { stage: "Poster", title: "Presenting the solution", text: "Condensed the whole project into one stakeholder-facing poster for the December showcase." },
];

const econRows = [
    { label: "Capital cost", d1: "$5,847", d2: "$9,389" },
    { label: "Annual operating cost", d1: "$22,822", d2: "$7,632" },
    { label: "Net present worth (8%, 2 yr)", d1: "$113,078", d2: "$610,944" },
    { label: "Modified B/C ratio", d1: "20.3", d2: "66.1" },
    { label: "Payback", d1: "Year 1", d2: "Year 1" },
];

const assumptions = [
    "Cost of OR delay (~$56.30 per OR minute)",
    "OR schedule (8 ORs) and annual case count (~2,500 cases)",
    "Staffing and median wages (engineers, nurses, software)",
    "Equipment pricing (reels, clips, mounts, labels)",
    "Line removal rate and time to restore a line",
    "Training, maintenance and repair time",
];

const skills = [
    "Stakeholder Interviews", "Problem Diagnosis", "Aim Statements", "QFD", "Lean Canvas",
    "Engineering Economics", "Present Worth & B/C Analysis", "Sensitivity Analysis", "Excel Modelling",
    "Risk Assessment", "Process Simulation", "Gantt & Jira", "Technical Writing", "Poster Communication",
];

const SectionTitle = ({ children }) => (
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent text-center">
        {children}
    </h2>
);

const Card = ({ children, className = "" }) => (
    <div className={`p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:-translate-y-1 transition-all ${className}`}>
        {children}
    </div>
);

const references = [
    "C. Andrew and M. Fitzsimons, “Intrahospital Patient Transport: Checklists, Adverse Events, and Other Considerations for the Anesthesia Professional,” APSF Newsletter, 2025.",
    "A. Olufemi (Community Partner), “Stakeholder Design Review 2,” McMaster Children's Hospital, Nov. 5, 2026.",
    "C. P. Childers and M. Maggard-Gibbons, “Understanding Costs of Care in the Operating Room,” JAMA Surgery, vol. 153, no. 4, p. e176233, 2018, doi: 10.1001/jamasurg.2017.6233.",
    "P. Arora et al., “Delayed Transfer of Critically Ill Patients from Emergency Department to Intensive Care Unit,” Indian Journal of Critical Care Medicine, vol. 27, no. 8, pp. 580–582, 2023, doi: 10.5005/jp-journals-10071-24502.",
    "J. Mhyre, N. Ward, T. M. Whited, and M. Anders, “Randomized Controlled Simulation Trial to Compare Transfer Procedures for Emergency Cesarean,” Journal of Obstetric, Gynecologic, & Neonatal Nursing, vol. 49, no. 3, pp. 272–282, 2020, doi: 10.1016/j.jogn.2020.01.006.",
    "A. Boquet et al., “A Theoretical Model of Flow Disruptions for the Anesthesia Team During Cardiovascular Surgery,” Journal of Patient Safety, vol. 17, no. 6, 2017, doi: 10.1097/pts.0000000000000406.",
    "M. Russo et al., “Preventing Inadvertent Drain Removal Using a Novel Catheter Securement Device,” Scientific Reports, vol. 13, no. 1, p. 16130, 2023, doi: 10.1038/s41598-023-37850-2.",
    "M. Holmer, B. Olde, F. Sandberg, and L. Sörnmo, “Detection of Needle Dislodgement Using Extracorporeal Pressure Signals: A Feasibility Study,” ASAIO Journal, vol. 66, no. 4, pp. 454–462, 2020, doi: 10.1097/mat.0000000000001020.",
];

const Cite = ({ n }) => (
    <sup className="ml-0.5">
        <a href={`#ref-${n}`} className="text-blue-400 hover:text-blue-300 text-xs font-normal" aria-label={`Reference ${n}`}>[{n}]</a>
    </sup>
);

const Tag = ({ children }) => (
    <span className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition">
        {children}
    </span>
);

export const LearningPortfolio = () => {
    return (
        <div className="min-h-screen bg-black text-gray-100">
            <StarsBackground />

            {/* Header */}
            <nav className="fixed top-0 w-full z-40 backdrop-blur-lg border-b border-white/10 shadow-lg">
                <div className="max-w-5xl mx-auto px-4 flex justify-between items-center h-16">
                    <a href={homeLink} className="flex items-center gap-2 font-mono text-xl font-bold text-white">
                        <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                        <span>Sivansh <span className="text-blue-500">Nivarthi</span></span>
                    </a>
                    <div className="hidden md:flex items-center space-x-6">
                        {navLinks.map((l) => (
                            <a key={l.href} href={l.href} className="text-gray-300 hover:text-white transition-colors text-sm">{l.label}</a>
                        ))}
                    </div>
                </div>
            </nav>

            <main className="relative z-10">
                {/* Hero */}
                <section className="min-h-screen flex items-center justify-center pt-20 px-4">
                    <RevealOnScroll>
                        <div className="text-center max-w-3xl mx-auto">
                            <p className="font-mono text-blue-400 mb-4">IBEHS 4P03 · Learning Portfolio · Fall 2026</p>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                                Disconnection Innovation
                            </h1>
                            <p className="text-gray-300 text-lg mb-8">
                                How our team helped McMaster Children's Hospital rethink the way medical lines are
                                managed when patients are moved in the operating room, and what I learned acting as a
                                consultant instead of a builder.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                                <Card>
                                    <p className="text-sm text-gray-400">Community Partner</p>
                                    <p className="font-bold">Dr. Ajani Olufemi</p>
                                    <p className="text-sm text-gray-400">Pediatric Neurosurgeon, McMaster Children's Hospital</p>
                                </Card>
                                <Card>
                                    <p className="text-sm text-gray-400">Team 23</p>
                                    <p className="text-sm text-gray-300">Sivansh Nivarthi, Ryan Seyedan, Samuel O'Donoghue, Zoe Pan, Eric Augustinepillai</p>
                                </Card>
                                <Card>
                                    <p className="text-sm text-gray-400">My focus</p>
                                    <p className="font-bold">Economic analysis</p>
                                    <p className="text-sm text-gray-400">and the electronic alert design</p>
                                </Card>
                            </div>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Problem */}
                <section id="problem" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-3xl mx-auto">
                            <SectionTitle>The Problem</SectionTitle>
                            <Card className="mb-6">
                                <p className="text-gray-300">
                                    During surgery a patient can be connected to IV lines, arterial lines, urinary catheters,
                                    breathing tubes and ECG leads. When the patient is moved on or off the OR table, these
                                    lines get snagged and pulled out. Each removal harms the patient and delays surgery while
                                    staff restore the line. Today, prevention relies almost entirely on staff vigilance.<Cite n={1} />
                                </p>
                            </Card>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                <Card className="text-center">
                                    <p className="text-3xl font-bold text-blue-500">~10%<Cite n={1} /></p>
                                    <p className="text-sm text-gray-400">of transfers involve a line or tube removal</p>
                                </Card>
                                <Card className="text-center">
                                    <p className="text-3xl font-bold text-blue-500">~15.9 min<Cite n={2} /></p>
                                    <p className="text-sm text-gray-400">average delay per removal event</p>
                                </Card>
                                <Card className="text-center">
                                    <p className="text-3xl font-bold text-blue-500">$56/min<Cite n={3} /></p>
                                    <p className="text-sm text-gray-400">estimated cost of OR time</p>
                                </Card>
                            </div>
                            <p className="text-gray-400 text-sm text-center mb-12">
                                Stakeholders: Hamilton Health Sciences, anesthesiologists (who manage the most critical lines),
                                OR nurses, and the patients themselves.
                            </p>

                            <h3 className="text-xl font-bold mb-4 text-center">What we aimed for</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {objectives.map((o) => (
                                    <Card key={o.metric}>
                                        <p className="text-xl font-bold text-blue-500 mb-1">{o.metric}</p>
                                        <p className="text-sm text-gray-300">{o.text}{o.cite && <Cite n={o.cite} />}</p>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Journey */}
                <section id="journey" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-3xl mx-auto">
                            <SectionTitle>How the Project Evolved</SectionTitle>
                            <ol className="relative border-l border-blue-500/40 ml-3 space-y-8">
                                {journey.map((j) => (
                                    <li key={j.stage} className="ml-6">
                                        <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-blue-500" aria-hidden="true"></span>
                                        <p className="font-mono text-sm text-blue-400">{j.stage}</p>
                                        <h3 className="text-lg font-bold">{j.title}</h3>
                                        <p className="text-gray-300 text-sm">{j.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Designs */}
                <section id="designs" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-4xl mx-auto">
                            <SectionTitle>Design Alternatives</SectionTitle>
                            <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
                                We deliberately took two very different approaches: one that reduces harm by detecting a
                                disconnection quickly, and one that prevents the disconnection in the first place. Both were
                                compared against the status quo of staff vigilance.
                            </p>

                            <Card className="mb-8">
                                <h3 className="text-xl font-bold mb-2">Design 1: Electronic Alert System</h3>
                                <figure>
                                    <img src={design1Img} alt="Workflow diagram: patient lines feed existing monitoring equipment, a signal monitoring interface passes the signal to an ESP32 microcontroller, which triggers a visual alert and an audible alert." className="rounded-lg w-full bg-white mb-2" />
                                    <figcaption className="text-xs text-gray-400 mb-4">Figure 1. The alert system reads signals already available from hospital monitors and raises a light and sound alarm when a line drops out.</figcaption>
                                </figure>
                                <p className="text-gray-300 text-sm mb-2">
                                    Uses connection-status information from existing patient monitors. A microcontroller
                                    (e.g. ESP32) watches for loss of signal and triggers visual and audible alerts.
                                </p>
                                <p className="text-sm"><span className="text-blue-400 font-bold">Changed by feedback:</span> <span className="text-gray-300">the alert target was tightened from 10 seconds to 1 second after Dr. Olufemi told us 10 seconds was far too long in the OR.</span><Cite n={2} /></p>
                            </Card>

                            <Card>
                                <h3 className="text-xl font-bold mb-2">Design 2: Reel-Based Wire Management</h3>
                                <figure>
                                    <img src={design2Img} alt="Concept sketch: lines run from the patient through a clip and stopper on the bed rail to independent spring reels on the equipment stand, which pay out slack when the patient moves and take it up afterwards." className="rounded-lg w-full bg-white mb-2" />
                                    <figcaption className="text-xs text-gray-400 mb-4">Figure 2. A central clip keeps patient-side slack fixed, while independent reels on the equipment stand release extra length as the patient moves and take it back afterwards.</figcaption>
                                </figure>
                                <p className="text-gray-300 text-sm mb-2">
                                    Lines are routed through a central Y clip with a stopper, then onto independent reels that
                                    behave like a retractable leash, giving slack instead of letting the line pull tight.
                                </p>
                                <p className="text-sm"><span className="text-blue-400 font-bold">Changed by feedback:</span> <span className="text-gray-300">a Y shape to bring in lines from the upper and lower body, better line accessibility, and leaving out unsuitable tubing such as the airway.</span><Cite n={2} /></p>
                            </Card>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Evidence */}
                <section id="evidence" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-4xl mx-auto">
                            <SectionTitle>Evidence & Recommendation</SectionTitle>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <Card>
                                    <h3 className="text-lg font-bold mb-3">Mock transfer simulation</h3>
                                    <ul className="text-sm text-gray-300 space-y-2">
                                        <li><span className="text-blue-400 font-bold">4:00</span> routine transfer (both designs)<Cite n={5} /></li>
                                        <li><span className="text-blue-400 font-bold">4:00</span> with Design 2 when the patient moves past the initial slack, since the reel pays out more line</li>
                                        <li><span className="text-blue-400 font-bold">4:37</span> with Design 2 if a reel jams and is cleared<Cite n={6} /></li>
                                        <li><span className="text-blue-400 font-bold">≥ 14:00</span> with Design 1 when a line is pulled, because it alerts staff but the line still has to be restored</li>
                                    </ul>
                                </Card>
                                <Card>
                                    <h3 className="text-lg font-bold mb-3">Supporting evidence</h3>
                                    <ul className="text-sm text-gray-300 space-y-2">
                                        <li>Coiled catheter securement resisted <span className="text-blue-400 font-bold">79 N</span> versus 19 N for linear fixation, suggesting a slack-based design resists removal.<Cite n={7} /></li>
                                        <li>Published detection systems take 12–17 s to detect a dislodgement, so meeting a 1 s alert is still unproven for Design 1.<Cite n={8} /></li>
                                    </ul>
                                </Card>
                            </div>

                            <Card className="mb-8 overflow-x-auto">
                                <h3 className="text-lg font-bold mb-3">Economic comparison (vs. status quo, 2026 CAD)</h3>
                                <table className="w-full text-sm text-left">
                                    <thead>
                                        <tr className="border-b border-white/10 text-gray-400">
                                            <th className="py-2 pr-4 font-normal">Measure</th>
                                            <th className="py-2 pr-4 font-normal">Design 1: Alert</th>
                                            <th className="py-2 font-normal">Design 2: Reels</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {econRows.map((r) => (
                                            <tr key={r.label} className="border-b border-white/5">
                                                <td className="py-2 pr-4 text-gray-300">{r.label}</td>
                                                <td className="py-2 pr-4">{r.d1}</td>
                                                <td className="py-2 font-bold text-blue-400">{r.d2}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p className="text-xs text-gray-400 mt-3">
                                    Avoided OR delay (valued at ~$56.30 per OR minute<Cite n={3} />) is the biggest driver for both designs. Design 2's NPW stayed positive and
                                    above Design 1's across every value tested in the sensitivity analysis.
                                </p>
                            </Card>

                            <Card className="border-blue-500/40">
                                <h3 className="text-xl font-bold mb-2">Our recommendation: Design 2</h3>
                                <p className="text-gray-300 text-sm mb-4">
                                    Design 2 prevents removals instead of only reacting to them, costs less to run, and delivers
                                    far more value. We proposed a staged rollout overseen by Hamilton Health Sciences, with
                                    decision gates at each stage:
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-4">
                                    <div className="rounded-lg bg-blue-500/10 p-3"><p className="text-blue-400 font-bold">2027</p><p className="text-gray-300">Prototype and testing</p></div>
                                    <div className="rounded-lg bg-blue-500/10 p-3"><p className="text-blue-400 font-bold">Early 2028</p><p className="text-gray-300">Verification and economic review</p></div>
                                    <div className="rounded-lg bg-blue-500/10 p-3"><p className="text-blue-400 font-bold">Late 2028</p><p className="text-gray-300">Regulatory prep and limited pilot</p></div>
                                    <div className="rounded-lg bg-blue-500/10 p-3"><p className="text-blue-400 font-bold">2029–2030</p><p className="text-gray-300">Conditional full operation</p></div>
                                </div>
                                <p className="text-xs text-gray-400">
                                    <span className="font-bold">Limitations:</span> the 50% reduction in removals is untested, the
                                    economics rely on literature estimates, and no prototype has measured real time savings yet.
                                    Design 2 would likely need clinical evidence as a higher-risk device.
                                </p>
                            </Card>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Contributions */}
                <section id="contributions" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-3xl mx-auto">
                            <SectionTitle>My Contributions</SectionTitle>
                            <div className="grid grid-cols-1 gap-6">
                                <Card>
                                    <h3 className="text-xl font-bold mb-3">Economic analysis</h3>
                                    <p className="text-gray-300 text-sm mb-4">
                                        I worked on the economic model that ended up deciding our recommendation. I didn't want
                                        any cost to be hand-waved, so I tried to account for every factor that could move the
                                        numbers:
                                    </p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {assumptions.map((a) => <Tag key={a}>{a}</Tag>)}
                                    </div>
                                    <p className="text-gray-300 text-sm">
                                        These fed a present worth comparison at an 8% MARR over two years, with annual worth,
                                        benefit-cost and incremental analysis as checks, plus a sensitivity analysis showing
                                        which inputs mattered most.
                                    </p>
                                </Card>
                                <Card>
                                    <h3 className="text-xl font-bold mb-3">Design alternatives</h3>
                                    <p className="text-gray-300 text-sm">
                                        I helped develop Design 1, the electronic alert system, drawing on my electrical
                                        background for the monitor-to-microcontroller alert workflow. I also gave input on
                                        Design 2, the reel-based wire management system, as the team refined both concepts for
                                        our Community Partner.
                                    </p>
                                </Card>
                                <Card>
                                    <h3 className="text-xl font-bold mb-3">Team logistics</h3>
                                    <p className="text-gray-300 text-sm">
                                        I built our Lean Canvas in Milestone 1 and was responsible for submitting the team's
                                        deliverables.
                                    </p>
                                </Card>
                            </div>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* Reflection */}
                <section id="reflection" className="py-20 px-4">
                    <RevealOnScroll>
                        <div className="max-w-3xl mx-auto">
                            <SectionTitle>Reflection & Learning</SectionTitle>
                            <div className="space-y-6">
                                <Card>
                                    <h3 className="text-lg font-bold mb-2">Designing for someone else to build</h3>
                                    <p className="text-gray-300 text-sm">
                                        Working with a Community Partner felt familiar from my previous design project, where we
                                        also had to turn one person's wants, needs and constraints into a solution. What was new
                                        was that coming up with ideas wasn't the hard part. I had plenty of starting points, and
                                        the team helped polish them into real solutions. The challenge was that the final product
                                        was a design, not something tangible like my other projects. Taking a consulting approach
                                        meant I couldn't prove an idea by building it. I had to convince someone else to develop
                                        and implement it using evidence, assumptions and numbers.
                                    </p>
                                </Card>
                                <Card>
                                    <h3 className="text-lg font-bold mb-2">Not letting assumptions slide</h3>
                                    <p className="text-gray-300 text-sm">
                                        The economic analysis was tricky because there were far more factors than I expected.
                                        The calculations themselves were straightforward with Excel, but deciding what to include
                                        was not. I pushed to account for OR delays and their cost, staffing and wages, equipment
                                        pricing, OR schedules and annual case counts. Sometimes I couldn't find solid data and
                                        had to let an assumption go, but most of the time it made the model more defensible.
                                        The sensitivity analysis taught me that not every assumption matters equally: OR delay
                                        cost drove almost everything, while equipment prices barely moved the result.
                                    </p>
                                </Card>
                                <Card>
                                    <h3 className="text-lg font-bold mb-2">What I would do differently</h3>
                                    <p className="text-gray-300 text-sm">
                                        Looking back, I would run a rough sensitivity analysis much earlier and confirm the
                                        highest-impact assumptions, like OR delay cost and the expected reduction in removals,
                                        with our Community Partner before refining everything else. That would have pointed my
                                        effort at the numbers that actually changed our decision.
                                    </p>
                                </Card>
                                <Card>
                                    <h3 className="text-lg font-bold mb-2">Where I'll use this next</h3>
                                    <p className="text-gray-300 text-sm">
                                        In future engineering and consulting work I'll document my assumptions openly, test
                                        which ones drive the outcome, and present a recommendation alongside its limitations.
                                        This project also showed me the value of a team that can turn a pile of rough ideas into
                                        two focused, very different alternatives that stakeholders can actually compare.
                                    </p>
                                </Card>
                            </div>

                            <h3 className="text-xl font-bold mt-12 mb-4 text-center">Skills I developed</h3>
                            <div className="flex flex-wrap justify-center gap-2">
                                {skills.map((s) => <Tag key={s}>{s}</Tag>)}
                            </div>

                            <div className="text-center mt-12">
                                <a href={homeLink} className="inline-flex items-center gap-2 border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500/10">
                                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to my portfolio
                                </a>
                            </div>
                        </div>
                    </RevealOnScroll>
                </section>

                {/* References */}
                <section id="references" className="py-16 px-4">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-2xl font-bold mb-6 text-center">References</h2>
                        <ol className="space-y-3 text-xs text-gray-400">
                            {references.map((r, i) => (
                                <li key={i} id={`ref-${i + 1}`} className="flex gap-2 scroll-mt-20">
                                    <span className="text-blue-400 shrink-0">[{i + 1}]</span>
                                    <span>{r}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="text-xs text-gray-500 mt-6">
                            Design figures are from our Team 23 poster. All project content was produced by Team 23 for
                            IBEHS 4P03 at McMaster University, Fall 2026.
                        </p>
                    </div>
                </section>
            </main>

            <div className="relative z-10">
                <Footer />
            </div>
        </div>
    );
};
