import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  ChevronRight,
  Globe,
  HeartHandshake,
  Landmark,
  Lightbulb,
  MapPinned,
  Medal,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { PERSONAL_INFO, POSITIONS, KEY_ACHIEVEMENTS, NEWS, VISION_PILLARS } from '../constants';

const localImage = (name: string) => `/${name}`;

const HERO_IMAGE = localImage('photo12.jpg.jpeg');
const GALLERY_IMAGES = [
  localImage('photo1.jpg.jpeg'),
  localImage('photo10.jpg.jpeg'),
  localImage('photo13.jpg.jpeg'),
  localImage('photo5.jpg.jpeg'),
  localImage('photo6.jpg.jpeg'),
  localImage('photo7.jpg.jpeg'),
  localImage('photo8.jpg.jpeg'),
  localImage('photo9.jpg.jpeg'),
];

const JOURNEY_STEPS = [
  {
    year: 'Public Voice',
    title: 'Journalism & civic narration',
    text: 'A background in public communication shaped a leadership style focused on clarity, documentation and people-first messaging.',
    icon: BookOpen,
  },
  {
    year: 'Governance',
    title: 'Advisor to the Chief Minister',
    text: 'Works across policy communication, institutional coordination and development-facing public initiatives for Nagaland.',
    icon: Landmark,
  },
  {
    year: 'Politics',
    title: 'Secretary General, NDPP',
    text: 'Connects organisation, grassroots engagement and strategic planning with a long-term vision for regional stability.',
    icon: Users,
  },
  {
    year: 'Sports',
    title: 'National sports administration',
    text: 'Supports athletics, youth opportunity and Northeast representation through national and regional sporting platforms.',
    icon: Trophy,
  },
];

const IMPACT_METRICS = [
  { value: '4+', label: 'Major public mandates', icon: Shield },
  { value: '10M+', label: 'Youth-focused policy reach', icon: Users },
  { value: '8', label: 'Northeast states connected through sport', icon: MapPinned },
  { value: 'Global', label: 'Cultural & sporting representation', icon: Globe },
];

const EXPERTISE_AREAS = [
  {
    title: 'Governance Communication',
    text: 'Converting policy priorities into clear public narratives, consultative action and accountable communication.',
    icon: Landmark,
  },
  {
    title: 'Investment Facilitation',
    text: 'Building confidence around Nagaland as a serious destination for infrastructure, innovation and sustainable growth.',
    icon: Briefcase,
  },
  {
    title: 'Sports Development',
    text: 'Strengthening pathways for athletes, events, administration and Northeast participation in national platforms.',
    icon: Medal,
  },
  {
    title: 'Youth Leadership',
    text: 'Placing young people at the centre of development through skills, opportunity, discipline and exposure.',
    icon: Sparkles,
  },
  {
    title: 'Cultural Diplomacy',
    text: 'Positioning Naga culture, creativity and identity as a confident bridge to national and international audiences.',
    icon: HeartHandshake,
  },
  {
    title: 'Strategic Roadmaps',
    text: 'Connecting long-term vision with practical execution across institutions, communities and public partnerships.',
    icon: Target,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const getIcon = (name: string, size = 24) => {
  const props = { size, strokeWidth: 1.5 };
  switch (name) {
    case 'Shield': return <Shield {...props} />;
    case 'Users': return <Users {...props} />;
    case 'TrendingUp': return <TrendingUp {...props} />;
    case 'Trophy': return <Trophy {...props} />;
    case 'Globe': return <Globe {...props} />;
    case 'Award': return <Award {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Heart': return <HeartHandshake {...props} />;
    default: return <Lightbulb {...props} />;
  }
};

const SectionHeader = ({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    className="section-heading mb-8 md:mb-12"
  >
    <span className="eyebrow">{eyebrow}</span>
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-10">
      <h2 className="section-title max-w-4xl">{title}</h2>
      {text && <p className="section-copy max-w-xl">{text}</p>}
    </div>
  </motion.div>
);

const Home: React.FC = () => {
  return (
    <div className="site-surface relative overflow-hidden transition-colors duration-700">
      <div className="ambient-grid" />
      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />

      <section className="relative z-10 px-4 sm:px-6 md:px-10 pt-28 md:pt-36 pb-12 md:pb-20">
        <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="premium-pill mb-6 md:mb-8">
              <span className="status-dot" />
              Official leadership portfolio
            </div>

            <h1 className="hero-title">
              Abu Metha
              <span> Legacy in Motion</span>
            </h1>

            <p className="hero-copy max-w-3xl">
              {PERSONAL_INFO.tagline} A professional digital profile built around governance, youth, sport, culture and Nagaland's emerging development story.
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap gap-3 md:gap-4">
              <Link to="/about" className="primary-btn">
                Explore Biography <ArrowUpRight size={16} />
              </Link>
              <Link to="/vision" className="secondary-btn">
                View Vision <ChevronRight size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="hero-portrait-card">
              <img src={HERO_IMAGE} alt="Abu Metha" className="h-full w-full object-cover" />
              <div className="hero-portrait-overlay" />
              <div className="hero-portrait-caption">
                <p>Strategic Leadership</p>
                <h3>Governance • Youth • Sports</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-10 md:py-16">
        <div className="mx-auto max-w-[1380px]">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5"
          >
            {IMPACT_METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div variants={fadeUp} key={item.label} className="metric-card">
                  <Icon size={20} />
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader
            eyebrow="Institutional roles"
            title="Mandates handled with discipline, clarity and public purpose."
            text="The cards below stay in two clean columns, so the website looks balanced on desktop and controlled on mobile."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 md:gap-6"
          >
            {POSITIONS.map((pos) => (
              <motion.div variants={fadeUp} key={pos.id}>
                <Link to={`/position/${pos.id}`} className="role-card group">
                  <div className="role-icon">{getIcon(pos.icon)}</div>
                  <span>{pos.organization}</span>
                  <h3>{pos.title}</h3>
                  <p>{pos.description}</p>
                  <div className="card-link-row">
                    Details <ArrowUpRight size={14} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20 surface-band">
        <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">About Abu Metha</span>
            <h2 className="section-title mt-3">A public figure shaped by communication, institutions and regional ambition.</h2>
            <p className="section-copy mt-5">
              Abu Metha's public journey connects journalism, political organisation, government advisory work, investment facilitation and sports administration. The profile presents him not just through titles, but through the larger themes of youth opportunity, cultural confidence and development communication.
            </p>
            <Link to="/about" className="text-link mt-7 inline-flex">
              Read full professional biography <ArrowUpRight size={15} />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 grid grid-cols-2 gap-3 md:gap-5"
          >
            {JOURNEY_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div variants={fadeUp} key={step.title} className="timeline-card">
                  <div className="timeline-topline">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <Icon size={18} />
                  </div>
                  <p className="timeline-year">{step.year}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader
            eyebrow="Expertise"
            title="Professional focus areas presented with clean two-card alignment."
            text="This section makes the site feel fuller, more serious and more complete without becoming messy."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 md:gap-6"
          >
            {EXPERTISE_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <motion.div variants={fadeUp} key={area.title} className="expertise-card">
                  <div className="expertise-icon"><Icon size={20} /></div>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20 surface-band">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader
            eyebrow="Vision pillars"
            title="A future-facing roadmap for Nagaland's youth, culture and growth."
          />
          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {VISION_PILLARS.map((pillar) => (
              <Link to={`/vision/${pillar.id}`} key={pillar.id} className="vision-card group">
                <div className="vision-icon" style={{ color: pillar.color, backgroundColor: `${pillar.color}18` }}>
                  {getIcon(pillar.icon, 22)}
                </div>
                <span>{pillar.tag}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader
            eyebrow="Selected highlights"
            title="Sport, culture and institution-building milestones."
          />
          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {KEY_ACHIEVEMENTS.map((item) => (
              <Link to={`/achievement/${item.id}`} key={item.id} className="achievement-card group">
                <div className="achievement-top">
                  <div className="role-icon">{getIcon(item.icon)}</div>
                  <ArrowUpRight size={16} />
                </div>
                <span>{item.organization}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20 surface-band">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader eyebrow="Visual archive" title="Public moments and institutional appearances." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {GALLERY_IMAGES.map((src, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="gallery-card"
                key={src}
              >
                <img src={src} alt={`Abu Metha public archive ${idx + 1}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 py-12 md:py-20">
        <div className="mx-auto max-w-[1380px]">
          <SectionHeader eyebrow="Official updates" title="Recent strategic dispatches and public work." />
          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {NEWS.slice(0, 4).map((item) => (
              <Link to={`/news/${item.id}`} key={item.id} className="news-card group">
                <img src={item.image} alt={item.title} />
                <div>
                  <p><CalendarDays size={12} /> {item.date}</p>
                  <h3>{item.title}</h3>
                  <span>Read update <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-6 md:px-10 pt-6 pb-16 md:pb-24">
        <div className="mx-auto max-w-[1380px] cta-panel">
          <span className="eyebrow">Strategic connection</span>
          <h2>For collaborations, institutional communication or development-facing initiatives.</h2>
          <Link to="/contact" className="primary-btn light-on-dark">
            Contact Office <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
