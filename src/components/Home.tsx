import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Coins,
  FileText,
  Github,
  GraduationCap,
  Leaf,
  Linkedin,
  Mail,
  Search,
  Users,
} from 'lucide-react';
import profileImage from 'figma:asset/ba378b6b419f8e7ce9775ce8a9b1de43a633cc3b.png';
import { useTheme } from '../contexts/ThemeContext';
import ActivityCard from './ActivityCard';
import Tag from './Tag';

const iconClass = 'w-5 h-5';

const experience = [
  {
    icon: <Briefcase className={iconClass} />,
    title: 'Product Assistant, Fengjing Capital',
    date: 'Beijing, Jun – Aug 2025',
    description:
      'Summer internship at a private securities fund manager. I analysed market data every month and summarised trends for senior management, revised fund contracts and due diligence questionnaires, helped with fund filings, and wrote content for the website and WeChat account.',
  },
  {
    icon: <Users className={iconClass} />,
    title: 'International Mentor, Lund University',
    date: 'Lund, Aug – Oct 2025',
    description:
      'Helped new international students settle in at the university and helped organise cultural events.',
  },
];

const projects = [
  {
    icon: <Leaf className={iconClass} />,
    title: 'Can an AI leader also lead on ESG?',
    date: 'Université Laval, autumn 2026',
    description:
      "Group report on Microsoft's data and ESG strategy. We found strong ESG data and tools, but total emissions well above the 2020 baseline as datacenters grow.",
  },
  {
    icon: <Search className={iconClass} />,
    title: 'Customer research for Chocolats Favoris',
    date: 'Université Laval, autumn 2026',
    description:
      'Team project on a Québec ice cream and chocolate brand, using a survey of 42 people and 111 Google reviews. I wrote the gap analysis and the recommendations.',
  },
  {
    icon: <Coins className={iconClass} />,
    title: 'Malmö Credits, a city currency',
    date: 'Lund University, spring 2026',
    description:
      'Group design for a currency that residents earn through mentoring, childcare and volunteering, then spend in local shops. I also wrote an essay on its potential and limits.',
  },
  {
    icon: <BarChart3 className={iconClass} />,
    title: 'Company report on Wuliangye',
    date: 'Training programme, Oct – Nov 2024',
    description:
      'In-depth report on a listed baijiu producer, with its business model, competitors and a market-size estimate.',
  },
  {
    icon: <FileText className={iconClass} />,
    title: 'Biotech digital transformation case',
    date: 'Training programme, Feb – Mar 2024',
    description:
      'Simulated consulting project for a Chinese biotech company. I compared platforms and competitors, and worked on the pricing strategy and marketing plan.',
  },
];

const education = [
  {
    icon: <GraduationCap className={iconClass} />,
    title: 'BSc in Economy and Society, Lund University',
    date: 'Sweden, Sep 2024 – Jun 2027 (expected)',
    description:
      'Courses include Financial Economics, International Economics, Statistics and Data, and Financial Systems: Development and Crises.',
  },
  {
    icon: <GraduationCap className={iconClass} />,
    title: 'Exchange semester, Université Laval',
    date: 'Québec City, Sep – Dec 2026',
    description:
      'Business Administration. Courses included Data Strategies for Organizational Responsibility and Consumer Behaviour.',
  },
];

const skills = [
  'Wind',
  'Hibor',
  'Excel',
  'PowerPoint',
  'Stata',
  'Python (basic)',
  'Research & Writing',
];

const languages = ['Mandarin Chinese (native)', 'English (fluent)'];

const interests = [
  { emoji: '⚽', label: 'Football' },
  { emoji: '🏸', label: 'Badminton' },
  { emoji: '⛳', label: 'Golf' },
  { emoji: '✈️', label: 'Traveling' },
  { emoji: '📚', label: 'Comics' },
];

const links = [
  { href: 'https://github.com/leonang553-bot', icon: <Github size={20} />, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ang-li-079012327', icon: <Linkedin size={20} />, label: 'LinkedIn' },
  { href: 'mailto:LEON050417@outlook.com', icon: <Mail size={20} />, label: 'LEON050417@outlook.com' },
];

export default function Home() {
  const { theme } = useTheme();
  const text = theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-700';
  const heading = 'mb-6 text-2xl font-bold';

  return (
    <main className="pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="mb-16 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
          <img
            src={profileImage}
            alt="Ang Li"
            className="w-52 h-52 flex-shrink-0 rounded-full object-cover shadow-lg border-4 border-white dark:border-[#252A34]"
          />
          <div>
            <h1 className="mb-4 text-5xl font-bold">Ang Li</h1>
            <p className={`max-w-2xl mb-6 leading-relaxed ${text}`}>
              I'm a final-year student in Economy and Society at Lund University in Sweden. I'm
              interested in financial systems, economic history and China's economy. In 2025 I
              interned as a product assistant at a fund manager in Beijing, and in autumn 2026 I was
              on exchange at Université Laval in Québec.
            </p>

            {/* Social Links */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
              {links.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 hover:text-[#60A5FA] transition-all duration-200 ${
                    theme === 'dark' ? 'text-[#E4E6EB]' : 'text-gray-900'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-14">
          <h2 className={heading}>Experience</h2>
          <div className="space-y-6">
            {experience.map(item => <ActivityCard key={item.title} {...item} />)}
          </div>
        </section>

        <section className="mb-14">
          <h2 className={heading}>Projects</h2>
          <div className="space-y-6">
            {projects.map(item => <ActivityCard key={item.title} {...item} />)}
          </div>
        </section>

        <section className="mb-14">
          <h2 className={heading}>Investing notes</h2>
          <p className={`max-w-2xl mb-4 leading-relaxed ${text}`}>
            In December 2026 I worked through an online investing course and tried its rules on real
            prices. Some of my notes are here, including a comparison of four funds and a ten-year
            test of waiting for a clear signal.
          </p>
          <Link
            to="/investing"
            className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#60A5FA] transition-colors"
          >
            Read the notes
            <ArrowRight size={18} />
          </Link>
        </section>

        <section className="mb-14">
          <h2 className={heading}>Education</h2>
          <div className="space-y-6">
            {education.map(item => <ActivityCard key={item.title} {...item} />)}
          </div>
        </section>

        <section className="mb-14">
          <h2 className={heading}>Skills & Languages</h2>
          <div className="flex flex-wrap gap-3">
            {[...skills, ...languages].map(label => <Tag key={label} label={label} />)}
          </div>
        </section>

        <section>
          <h2 className={heading}>Interests & Hobbies</h2>
          <div className="flex flex-wrap gap-3">
            {interests.map(interest => <Tag key={interest.label} {...interest} />)}
          </div>
        </section>
      </div>
    </main>
  );
}
