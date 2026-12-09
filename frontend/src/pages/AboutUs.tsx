import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AboutPhotoSlider } from "@/components/AboutPhotoSlider";
import { cn } from "@/lib/utils";
import {
  Building,
  Target,
  Eye,
  Award,
  Globe,
  Users,
  FileText,
  Shield,
  Heart,
  Lightbulb,
  BookOpen,
  Handshake,
  Megaphone,
  GraduationCap,
  Quote,
  Calendar,
  X,
  ZoomIn,
  Microscope,
  Compass,
  MessageSquare,
  TrendingUp,
  Mic,
  Presentation,
  Activity,
  Menu,
} from "lucide-react";

type AboutSectionId =
  | "who-we-are"
  | "genesis"
  | "mission-vision"
  | "goals"
  | "objectives"
  | "values"
  | "mous"
  | "activities";

const navItems: Array<{ id: AboutSectionId; label: string }> = [
  { id: "who-we-are", label: "Who We Are" },
  { id: "genesis", label: "Genesis" },
  { id: "mission-vision", label: "Mission & Vision" },
  { id: "goals", label: "Our Goals" },
  { id: "objectives", label: "Objectives" },
  { id: "values", label: "Our Core Values" },
  { id: "mous", label: "MoUs" },
  { id: "activities", label: "Our Activities" },
];

const goals = [
  { icon: Globe, text: "Work as a rural development network and policy think tank that develops and promotes alternative solutions to issues concerned with sustainable rural development." },
  { icon: Users, text: "Provide a platform for stakeholders to engage in rural development issues, present best practices and initiate policy dialogue." },
  { icon: Handshake, text: "Build a strong network by working in collaboration and cooperation with similar training, research, and academic organizations/institutions globally." },
  { icon: BookOpen, text: "Conduct cross-country policy research and evaluation studies and establish a knowledge-based resource storehouse in the field of sustainable rural development." },
  { icon: GraduationCap, text: "Focus on information dissemination and capacity building by organizing conferences, seminars, training on different thrust areas related to sustainable rural development." },
  { icon: Megaphone, text: "Advocate for sustainable rural development globally." },
];

const objectives = [
  "To provide platform for academicians, policy makers and practitioners to share their works and thought.",
  "To conduct and facilitate collaborative interdisciplinary cross country rural development issues / rural policy research.",
  "To promote action research on sustainable rural development in different countries.",
];

const values = [
  { icon: Heart, title: "Empathy", description: "Understanding the needs and aspirations of rural communities worldwide." },
  { icon: Globe, title: "Inclusivity", description: "Ensuring development benefits reach every segment of society." },
  { icon: Shield, title: "Integrity", description: "Maintaining the highest standards of transparency and accountability." },
  { icon: Users, title: "Collaboration", description: "Building partnerships that multiply our collective impact." },
];

const mous = [
  {
    id: "dwijendra-university",
    partner: "Dwijendra University, Indonesia",
    date: "3rd June 2022",
    reference: "556/UD.II/Kerja-S/VI/2022 | GFSRD/Asia/02/MoU/2022",
    scope: "Cooperation for the implementation of the Three Pillars of Higher Education (Tri Dharma Perguruan Tinggi) in education, research, and community service.",
    signatories: "Dr. Ir. Gede Sedana, M.Sc., M.M.A. (Rector) & Dr. Jayanta Choudhury (Founder, GFSRD, India)",
    image: "/mous/dwijendra-university-mou.jpg",
    alt: "Memorandum of Understanding between Dwijendra University, Indonesia and GFSRD, India",
  },
  {
    id: "itn-malang",
    partner: "Institut Teknologi Nasional Malang, Indonesia",
    date: "6th June 2022",
    reference: "ITN.05.1198/IX.REK/2022 | GFSRD/Asia/01-MoU/2022",
    scope: "Cooperation for the implementation of the Three Pillars of Higher Education (Tri Dharma Perguruan Tinggi) in education, research, and community service.",
    signatories: "Prof. Dr. Eng. Ir. Abraham Lomi, MSEE. (Rector) & Dr. Jayanta Choudhury (Founder, GFSRD, Asia Pacific)",
    image: "/mous/itn-malang-mou.jpg",
    alt: "Memorandum of Understanding between Institut Teknologi Nasional Malang, Indonesia and GFSRD, Asia Pacific",
  },
];

const activities = [
  { title: "Academic Courses", icon: GraduationCap },
  { title: "Research", icon: Microscope },
  { title: "Action Research", icon: Compass },
  { title: "Policy Dialogues", icon: MessageSquare },
  { title: "Capacity Building", icon: TrendingUp },
  { title: "Publication", icon: BookOpen },
  { title: "Conferences", icon: Mic },
  { title: "Seminars", icon: Presentation },
];

export default function AboutUs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSection = searchParams.get("section") as AboutSectionId | null;
  const validSections = navItems.map((n) => n.id);

  const initialSection: AboutSectionId =
    urlSection && validSections.includes(urlSection) ? urlSection : "who-we-are";

  const [activeSection, setActiveSection] = useState<AboutSectionId>(initialSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<{
    title: string;
    subtitle?: string;
    image: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (urlSection && validSections.includes(urlSection)) {
      setActiveSection(urlSection);
    }
  }, [urlSection]);

  const handleSelectSection = (section: AboutSectionId) => {
    setActiveSection(section);
    setSearchParams({ section });
    setMobileMenuOpen(false);
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 260, behavior: "smooth" });
    }
  };

  const activeLabel = navItems.find((n) => n.id === activeSection)?.label || "Who We Are";

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col font-sans selection:bg-[#1e4d2b] selection:text-white">
      <Header />
      <main className="flex-1 pb-12">
        {/* Compact Hero */}
        <div className="bg-gradient-hero text-primary-foreground pt-28 pb-10">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-3">
                <Building className="w-4 h-4" />
                <span className="text-sm font-medium">About GFSRD</span>
              </span>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Our Story & Mission
              </h1>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto text-sm md:text-base">
                Building a world where rural communities thrive through sustainable development, innovation, and global collaboration.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Two-Column Layout: Quick View Sidebar + Dynamic Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
            {/* Left Sidebar — Quick View Menu */}
            <aside className="w-full lg:sticky lg:top-24">
              {/* Mobile Toggle Button */}
              <div className="lg:hidden mb-4">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="w-full flex items-center justify-between bg-[#1e4d2b] text-white px-4 py-3 rounded-lg shadow-sm font-semibold text-sm uppercase tracking-wider"
                >
                  <span className="flex items-center gap-2">
                    <Menu className="w-4 h-4" /> Quick View Menu
                  </span>
                  <span className="text-xs bg-white/20 px-2.5 py-1 rounded">
                    {activeLabel.toUpperCase()}
                  </span>
                </button>
              </div>

              <nav
                className={cn(
                  "w-full bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden",
                  mobileMenuOpen ? "block mb-6" : "hidden lg:block"
                )}
              >
                <div className="bg-[#1e4d2b] text-white py-3 px-5 text-center border-b border-[#14381e]">
                  <h2 className="font-sans font-bold text-base md:text-lg tracking-wider">
                    Quick View
                  </h2>
                </div>

                <div className="flex flex-col divide-y divide-slate-200 text-xs md:text-sm font-semibold uppercase">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectSection(item.id)}
                      className={cn(
                        "w-full text-left px-5 py-3 transition-colors flex items-center justify-between",
                        activeSection === item.id
                          ? "bg-[#1e4d2b] text-white font-bold"
                          : "text-slate-800 hover:bg-slate-50"
                      )}
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </nav>
            </aside>

            {/* Right Column — Dynamic Content Area */}
            <section className="w-full min-w-0">
              <article className="w-full bg-white border border-slate-200 rounded-lg shadow-sm p-5 sm:p-6 lg:p-7">
                {/* Section Header & Breadcrumb */}
                <div className="border-b border-slate-200 pb-3 mb-5">
                  <h2 className="text-[#1e4d2b] text-xl sm:text-2xl font-bold tracking-wide uppercase leading-tight">
                    {activeLabel}
                  </h2>
                  <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500 font-medium">
                    <span className="text-[#1e4d2b] font-semibold">GFSRD</span>
                    <span>/</span>
                    <span className="uppercase">About Us</span>
                    <span>/</span>
                    <span className="text-slate-800 font-bold uppercase">
                      {activeLabel}
                    </span>
                  </div>
                </div>

                {/* 1. WHO WE ARE (Default Open: Who We Are + Image Slider + 4 Stat Boxes) */}
                {activeSection === "who-we-are" && (
                  <div className="space-y-6">
                    <div className="grid lg:grid-cols-2 gap-6 items-stretch">
                      <div className="relative h-full bg-slate-50/70 rounded-xl p-6 md:p-7 border border-slate-200 overflow-hidden flex flex-col">
                        <div className="flex items-start gap-4 mb-5">
                          <div className="w-12 h-12 rounded-xl bg-[#1e4d2b] flex items-center justify-center shrink-0">
                            <Building className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#1e4d2b] mb-0.5 block">
                              About GFSRD
                            </span>
                            <h3 className="font-display text-xl md:text-2xl font-semibold text-slate-900">
                              Who We Are
                            </h3>
                          </div>
                        </div>

                        <div className="relative flex-grow">
                          <Quote className="absolute -top-2 left-0 w-7 h-7 text-[#1e4d2b]/10 rotate-180" />
                          <p className="text-slate-700 leading-relaxed text-sm md:text-base pl-2">
                            GFSRD is registered as a Not-For-Profit Company under Section 8/15 under the Ministry of Corporate Affairs, Government of India. GFSRD is also ISO 9001:2015 certified with a mission to create a platform to bring and link Rural Development Research, Policies and Practices under one umbrella and advocate for Sustainable Rural Development globally.
                          </p>
                        </div>

                        <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#1e4d2b]/10 flex items-center justify-center shrink-0">
                              <Award className="h-4 w-4 text-[#1e4d2b]" />
                            </div>
                            <div>
                              <span className="text-xs font-semibold text-slate-900 block">ISO 9001:2015</span>
                              <span className="text-[11px] text-slate-500">Certified</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#1e4d2b]/10 flex items-center justify-center shrink-0">
                              <FileText className="h-4 w-4 text-[#1e4d2b]" />
                            </div>
                            <div>
                              <span className="text-xs font-semibold text-slate-900 block">Section 8/15</span>
                              <span className="text-[11px] text-slate-500">Registered NPO</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="min-h-[320px] md:min-h-[380px]">
                        <AboutPhotoSlider />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        { icon: Award, label: "ISO 9001:2015", desc: "Quality Certified" },
                        { icon: FileText, label: "Section 8/15", desc: "Registered NPO" },
                        { icon: Globe, label: "50+ Countries", desc: "Global Network" },
                        { icon: Users, label: "2M+ Farmers", desc: "Lives Impacted" },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#1e4d2b]/10 flex items-center justify-center mx-auto mb-2">
                            <item.icon className="h-4 w-4 text-[#1e4d2b]" />
                          </div>
                          <span className="font-semibold text-sm text-slate-900 block">{item.label}</span>
                          <span className="text-xs text-slate-500">{item.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. GENESIS */}
                {activeSection === "genesis" && (
                  <div className="grid md:grid-cols-5 gap-6 items-start">
                    <div className="md:col-span-3 bg-slate-50/70 rounded-xl p-6 border border-slate-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#1e4d2b]/10 flex items-center justify-center">
                          <Lightbulb className="h-5 w-5 text-[#1e4d2b]" />
                        </div>
                        <h3 className="font-display text-lg font-semibold text-slate-900">
                          Why GFSRD Was Founded
                        </h3>
                      </div>
                      <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                        Rural Development encompasses issues relating to all segments of the rural population and rural areas — presenting to policy makers and development practitioners with both problems as well as opportunities. It involves many dimensions and challenges, requiring an inter-disciplinary approach, which may not be possible to be addressed by individuals acting alone or by single institutions and organisations.
                      </p>
                      <p className="text-slate-700 leading-relaxed text-sm md:text-base mt-3">
                        Despite the abundance of best practice examples and the wealth of initiatives, success stories, innovations, and research related to rural issues, there are few common platforms to present these and advocate towards policy reform for sustainable rural development.
                      </p>
                    </div>
                    <div className="md:col-span-2 bg-slate-50/70 rounded-xl p-4 border border-slate-200">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewImage({
                            title: "Our Organization",
                            image: "/genesis.png",
                            alt: "GFSRD and ITN Malang conference participants",
                          })
                        }
                        aria-label="Expand Our Organization image"
                        className="group relative w-full h-[280px] bg-white rounded-xl flex items-center justify-center border border-dashed border-slate-300 overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#1e4d2b]"
                      >
                        <img
                          src="/genesis.png"
                          alt="GFSRD and ITN Malang conference participants"
                          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 bg-white/95 text-slate-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm border border-slate-200">
                          <ZoomIn className="w-3.5 h-3.5 text-[#1e4d2b]" />
                          Expand
                        </span>
                      </button>
                      <p className="text-xs text-slate-500 text-center mt-2">Our Organization</p>
                    </div>
                  </div>
                )}

                {/* 3. MISSION & VISION */}
                {activeSection === "mission-vision" && (
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-slate-50/70 rounded-xl p-6 border border-slate-200">
                      <div className="w-10 h-10 rounded-xl bg-[#1e4d2b]/10 flex items-center justify-center mb-4">
                        <Target className="h-5 w-5 text-[#1e4d2b]" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                        Our Mission
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                        To create a platform to bring and link Rural Development Researches, Policies and Practices in one umbrella and advocate for Sustainable Rural Development globally.
                      </p>
                    </div>

                    <div className="bg-slate-50/70 rounded-xl p-6 border border-slate-200">
                      <div className="w-10 h-10 rounded-xl bg-[#1e4d2b]/10 flex items-center justify-center mb-4">
                        <Eye className="h-5 w-5 text-[#1e4d2b]" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                        Our Vision
                      </h3>
                      <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                        Work as a rural development policy think tank that develops and promotes alternative solutions to issues concerned with sustainable rural development.
                      </p>
                    </div>
                  </div>
                )}

                {/* 4. GOALS */}
                {activeSection === "goals" && (
                  <div className="grid md:grid-cols-5 gap-6">
                    <div className="md:col-span-3 grid sm:grid-cols-2 gap-4">
                      {goals.map((goal, i) => (
                        <div
                          key={i}
                          className="bg-slate-50/70 rounded-xl p-5 border border-slate-200"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#1e4d2b]/10 flex items-center justify-center mb-3">
                            <goal.icon className="h-5 w-5 text-[#1e4d2b]" />
                          </div>
                          <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                            {goal.text}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="md:col-span-2 bg-slate-50/70 rounded-xl p-4 border border-slate-200 self-start">
                      <div className="w-full h-[300px] bg-white rounded-xl flex items-center justify-center border border-dashed border-slate-300 overflow-hidden">
                        <img
                          src="/incorporation.jpeg"
                          alt="GFSRD Certificate of Incorporation"
                          className="w-full h-full object-contain p-3"
                        />
                      </div>
                      <p className="text-xs text-slate-500 text-center mt-2">Certificate</p>
                    </div>
                  </div>
                )}

                {/* 5. OBJECTIVES */}
                {activeSection === "objectives" && (
                  <div className="space-y-3">
                    {objectives.map((obj, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 bg-slate-50/70 rounded-xl p-5 border border-slate-200"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#1e4d2b]/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[#1e4d2b] font-bold text-xs">{i + 1}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed text-sm md:text-base">{obj}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 6. CORE VALUES */}
                {activeSection === "values" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {values.map((value) => (
                      <div
                        key={value.title}
                        className="bg-slate-50/70 rounded-xl p-5 text-center border border-slate-200"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#1e4d2b]/10 flex items-center justify-center mx-auto mb-3">
                          <value.icon className="w-6 h-6 text-[#1e4d2b]" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-slate-900 mb-1">
                          {value.title}
                        </h3>
                        <p className="text-slate-600 text-xs">{value.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 7. MOUs */}
                {activeSection === "mous" && (
                  <div className="space-y-5">
                    <p className="text-slate-600 text-sm">
                      Official academic and institutional agreements signed with partner universities to advance education, research, and community development.
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                      {mous.map((mou) => (
                        <div
                          key={mou.id}
                          className="bg-slate-50/70 rounded-xl p-5 border border-slate-200 flex flex-col"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewImage({
                                title: mou.partner,
                                subtitle: mou.reference,
                                image: mou.image,
                                alt: mou.alt,
                              })
                            }
                            className="group relative w-full aspect-[3/4] bg-white rounded-xl border border-slate-200 overflow-hidden mb-4 focus:outline-none focus:ring-2 focus:ring-[#1e4d2b]"
                            aria-label={`View full MoU with ${mou.partner}`}
                          >
                            <img
                              src={mou.image}
                              alt={mou.alt}
                              className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 text-slate-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm border border-slate-200">
                              <ZoomIn className="w-3.5 h-3.5 text-[#1e4d2b]" />
                              View Document
                            </span>
                          </button>

                          <div className="space-y-2 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 text-xs text-[#1e4d2b] font-semibold">
                              <Calendar className="w-3.5 h-3.5 shrink-0" />
                              <span>Signed on {mou.date}</span>
                            </div>
                            <h3 className="font-display text-lg font-semibold text-slate-900">
                              {mou.partner}
                            </h3>
                            <p className="text-xs text-slate-500 font-mono">
                              Ref: {mou.reference}
                            </p>
                            <p className="text-slate-700 text-sm leading-relaxed">
                              {mou.scope}
                            </p>
                            <p className="text-xs text-slate-600 pt-2 mt-auto border-t border-slate-200">
                              <span className="font-semibold text-slate-800">Signatories:</span>{" "}
                              {mou.signatories}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8. OUR ACTIVITIES */}
                {activeSection === "activities" && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {activities.map((activity) => (
                      <button
                        key={activity.title}
                        type="button"
                        onClick={() => {}}
                        className="group bg-slate-50/70 rounded-xl p-6 text-center border border-slate-200 hover:border-[#1e4d2b]/40 hover:bg-emerald-50/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#1e4d2b]"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#1e4d2b]/10 group-hover:bg-[#1e4d2b]/15 flex items-center justify-center mb-3 transition-colors">
                          <activity.icon className="w-6 h-6 text-[#1e4d2b]" />
                        </div>
                        <h3 className="font-display text-sm font-semibold text-slate-900 uppercase tracking-wide">
                          {activity.title}
                        </h3>
                      </button>
                    ))}
                  </div>
                )}
              </article>
            </section>
          </div>
        </div>
      </main>

      {/* Full-size Image Preview Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewImage.title}
        >
          <div
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div>
                <h3 className="font-display text-base md:text-lg font-semibold text-slate-900">
                  {previewImage.title}
                </h3>
                {previewImage.subtitle && (
                  <p className="text-xs text-slate-500">{previewImage.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="Close image preview"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 overflow-auto flex items-center justify-center bg-slate-50">
              <img
                src={previewImage.image}
                alt={previewImage.alt}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
