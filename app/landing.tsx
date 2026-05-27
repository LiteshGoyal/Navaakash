'use client'

import React, { useState } from 'react';
import { 
  BookOpen, 
  Award, 
  Users, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  Layers, 
  Clock, 
  FileText 
} from 'lucide-react';

export default function NavaakashLanding() {
  const [activeTab, setActiveTab] = useState('all');

  const programs = [
    {
      id: 'jee-crash',
      category: 'jee',
      title: 'JEE Main Crash Course 2026',
      duration: 'Intensive Training',
      features: ['Daily 6-Hour Schedule', 'Daily Practice Papers (DPPs)', 'Intensive Training & Mock Tests', 'Limited seats remaining'],
      tag: 'Popular',
      highlight: 'Starts 13th March 2026'
    },
    {
      id: 'neet-two-year',
      category: 'neet',
      title: 'NEET Two-Year Comprehensive Program',
      duration: '2 Year Course',
      features: ['In-depth NCERT coverage', 'Advanced Botany & Zoology modules', 'Latest NTA pattern Mock Tests', 'Personalized Doubt Solving'],
      tag: 'Trending',
      highlight: 'Admissions Open for Session 2026-27'
    },
    {
      id: 'jee-dropper',
      category: 'jee',
      title: 'JEE Dropper / Repeater Batch',
      duration: '1 Year Target',
      features: ['Advanced problem-solving techniques', 'Rank-Oriented focus strategy', 'Percentile growth commitment', '100% Faculty Stability'],
      tag: 'High Focus',
      highlight: 'Targeting 99+ Percentile'
    },
    {
      id: 'foundation-9-10',
      category: 'foundation',
      title: 'Foundation Program (Class 9th & 10th)',
      duration: 'Early Lead',
      features: ['Conceptual Physics application', 'Chemistry memorization shortcuts', 'Strong Mathematical foundations', 'NTSE & Olympiad alignment'],
      tag: 'Early Edge',
      highlight: 'Build True Understanding'
    }
  ];

  const filteredPrograms = activeTab === 'all' ? programs : programs.filter(p => p.category === activeTab);

  const faculties = [
    {
      name: 'Manoj Tanwar',
      role: 'Chemistry Expert',
      experience: '30+ Years',
      exBg: 'Ex-Faculty At FIITJEE, AAKASH, Brilliant Tutorials'
    },
    {
      name: 'Subodh Kumar',
      role: 'Physics Expert',
      experience: '20+ Years',
      exBg: 'Ex-Faculty At FIITJEE, NARAYANA'
    },
    {
      name: 'Antash Manocha',
      role: 'Maths Expert',
      experience: '12+ Years',
      exBg: 'Ex-Faculty At AAKASH, Vedantu Lakshya'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b1329] text-gray-100 font-sans selection:bg-red-600 selection:text-white overflow-x-hidden">
      
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-gradient-to-r from-[#1b325f] via-red-600 to-[#162a50] text-white text-xs md:text-sm py-2 px-4 text-center font-medium tracking-wide shadow-inner animate-pulse">
        ✨ Admissions Open for Academic Session 2026-27 | Major Course Fees Payable After JEE Main Results! 🚀
      </div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b1329]/80 border-b border-gray-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Visual Logo Container linking back to the provided image asset */}
            <div className="relative w-12 h-12 bg-white rounded-xl p-1 shadow-lg flex items-center justify-center group overflow-hidden">
              <img 
                src="WhatsApp Image 2026-05-24 at 12.04.05 AM.jpeg" 
                alt="Navaakash Institute Logo" 
                className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div>
              <span className="text-xl md:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent">
                NAVAAKASH
              </span>
              <p className="text-[10px] tracking-[0.2em] uppercase text-red-500 font-bold">Institute</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#why-us" className="hover:text-red-500 transition-colors">Why Navaakash</a>
            <a href="#programs" className="hover:text-red-500 transition-colors">Programs</a>
            <a href="#faculty" className="hover:text-red-500 transition-colors">Expert Faculty</a>
            <a href="#contact" className="hover:text-red-500 transition-colors">Contact</a>
          </nav>

          <a 
            href="#apply" 
            className="bg-gradient-to-r from-[#1b325f] to-[#244585] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-blue-900/40 border border-blue-700/30"
          >
            Apply Now
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
        {/* Abstract Background Highlights matched to Logo Colors */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1b325f]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#1b325f]/40 border border-blue-500/30 rounded-full px-4 py-1.5 text-xs text-blue-400 font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-red-500 animate-spin" />
                KURUKSHETRA'S PREMIER COACHING HUB
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Rank-Oriented <br className="hidden sm:inline"/>
                Coaching for <span className="bg-gradient-to-r from-red-500 via-blue-400 to-white bg-clip-text text-transparent">JEE & NEET</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0">
                Expert guidance by stable, highly experienced faculty profiles. We relentlessly focus on deep conceptual clarity to guarantee substantial percentile growth.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a 
                  href="#programs" 
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-red-900/30 hover:brightness-110 transition-all group"
                >
                  Explore Batches 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="tel:+917400307400" 
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800/80 border border-slate-700 text-white font-semibold px-8 py-4 rounded-xl hover:bg-slate-800 transition-all"
                >
                  <Phone className="w-4 h-4 text-blue-400" />
                  +91 7400 30 7400
                </a>
              </div>

              {/* Instant Credibility Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800/60">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">50+</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Top 100 AIR</p>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">15+ Yrs</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Avg Faculty Exp.</p>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">1000+</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Students Mentored</p>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">100%</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Faculty Stability</p>
                </div>
              </div>

            </div>

            {/* Hero Right Visual Graphic (Referencing the provided Logo Image beautifully) */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <div className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 bg-gradient-to-tr from-[#1b325f] to-[#0b1329] rounded-3xl p-8 border border-blue-900/40 shadow-2xl flex items-center justify-center overflow-hidden group">
                {/* Background active pulse rings */}
                <div className="absolute inset-0 bg-radial-gradient from-blue-600/10 to-transparent opacity-50 pointer-events-none" />
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-600/20 rounded-full blur-2xl" />
                
                {/* Image Reference rendered optimally inside dynamic layout frame */}
                <img 
                  src="WhatsApp Image 2026-05-24 at 12.04.05 AM.jpeg" 
                  alt="Navaakash Logo Display" 
                  className="w-full h-full object-contain relative z-10 transform transition-transform duration-700 group-hover:rotate-1 group-hover:scale-105"
                />

                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md py-2.5 px-4 rounded-xl border border-slate-800 text-center text-xs text-gray-400 font-medium">
                  🚀 Launching dreams into successful realities.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / THE NAVAAKASH EDGE */}
      <section id="why-us" className="py-20 bg-[#0f1a36]/50 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="text-xs uppercase tracking-[0.25em] text-red-500 font-extrabold">The Navaakash Edge</h2>
            <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              A Rigorously Tested Rank Engineering Methodology
            </p>
            <p className="text-gray-400 text-sm sm:text-base">
              Say goodbye to traditional rote-learning frameworks. We focus heavily on absolute transparency and measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#0b1329] border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-800 transition-all">
              <div className="w-12 h-12 bg-blue-900/50 rounded-xl flex items-center justify-center text-blue-400 font-bold mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Guaranteed Score Growth</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We stand firmly by our structural promise — visible percentile growth with milestone targets set for 90+, 95+, 98+, and 99+ percentiles.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0b1329] border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-red-900 transition-all">
              <div className="w-12 h-12 bg-red-900/50 rounded-xl flex items-center justify-center text-red-400 font-bold mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% Stable Faculty</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                No mid-session, sudden teacher changes. Academic continuity is our supreme promise to protect completely uninterrupted preparation cycles.
              </p>
            </div>

            {/* Card 3 (Featured Value Prop) */}
            <div className="bg-gradient-to-b from-[#1b325f] to-[#0f1a36] border border-blue-600/40 p-6 rounded-2xl relative overflow-hidden group shadow-xl">
              <div className="absolute top-0 right-0 bg-red-600 text-white text-[9px] uppercase font-bold tracking-wider px-3 py-1 rounded-bl-lg">
                Exclusive
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white font-bold mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Pay After Results</h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                We maintain absolute trust in our seasoned teaching tier. Major course components remain completely payable only after your actual JEE Main results are declared!
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#0b1329] border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-800 transition-all">
              <div className="w-12 h-12 bg-blue-900/50 rounded-xl flex items-center justify-center text-blue-400 font-bold mb-4">
                04
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Concept First Focus</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Zero rote execution formats. Our instructional layout builds the precise "Why" before exploring the "How" to foster robust analytical frameworks.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CURATED ACADEMIC PROGRAMS */}
      <section id="programs" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-xs uppercase tracking-[0.25em] text-red-500 font-extrabold mb-2">Targeted Batches</h2>
              <p className="text-3xl font-bold text-white tracking-tight">Our High-Impact Programs</p>
            </div>
            
            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 self-start">
              {['all', 'jee', 'neet', 'foundation'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                    activeTab === tab 
                      ? 'bg-gradient-to-r from-[#1b325f] to-blue-800 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPrograms.map((p) => (
              <div key={p.id} className="bg-gradient-to-br from-slate-900 to-[#0b1329] border border-slate-800/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-slate-700 transition-all relative">
                <div className="absolute top-6 right-6 bg-slate-800 text-red-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-slate-700">
                  {p.tag}
                </div>

                <div>
                  <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold mb-3">
                    <Clock className="w-3.5 h-3.5" />
                    {p.duration}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">{p.title}</h3>
                  <p className="text-xs text-amber-400 font-semibold mb-6 flex items-center gap-1.5 bg-amber-500/10 w-fit px-3 py-1 rounded-full border border-amber-500/20">
                    <CheckCircle className="w-3 h-3" /> {p.highlight}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {p.features.map((f, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href="#apply" 
                  className="w-full text-center bg-slate-800/60 border border-slate-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-[#1b325f] hover:border-blue-600 transition-all"
                >
                  Request Batch Strategy Details
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERT FACULTY PROFILES */}
      <section id="faculty" className="py-20 bg-gradient-to-b from-[#0b1329] via-[#0f1a36] to-[#0b1329] border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <h2 className="text-xs uppercase tracking-[0.25em] text-red-500 font-extrabold">Unmatched Guidance</h2>
            <p className="text-3xl font-bold text-white tracking-tight">Learn From Industry Veterans</p>
            <p className="text-gray-400 text-sm">
              Elite instructors who have historically shaped top double-digit ranks within premier competitive paradigms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faculties.map((f, i) => (
              <div key={i} className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden group hover:translate-y-[-4px] transition-all">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#1b325f] to-red-600" />
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{f.name}</h3>
                    <p className="text-xs text-red-400 font-medium">{f.role}</p>
                  </div>
                  <div className="bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 text-center">
                    <span className="block text-xs text-gray-400">Exp.</span>
                    <span className="text-xs font-bold text-white">{f.experience}</span>
                  </div>
                </div>

                <div className="bg-[#0b1329] p-3.5 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] uppercase font-black tracking-wider text-gray-500 block mb-1">Pedigree Background</span>
                  <p className="text-xs text-gray-300 font-medium leading-relaxed">{f.exBg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ENROLLMENT APPLICATION FORM */}
      <section id="apply" className="py-20 relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1b325f]/90 to-[#162a50]/90 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-blue-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <GraduationCap className="w-40 h-40 text-white" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Secure Your Academic Spot Today</h2>
            <p className="text-blue-200 text-sm">
              Submit your inquiry below. Our Senior Academic Counselor will reach out within 2 hours to walk you through fee architectures & custom performance pathways.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-left">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">Student Full Name</label>
                <input type="text" placeholder="e.g. Rahul Sharma" className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors" required />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">Mobile Contact Number</label>
                <input type="tel" placeholder="e.g. +91 98765 43210" className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors" required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">Target Engineering / Medical Stream</label>
                <select className="w-full bg-[#0b1329] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors">
                  <option>JEE Main & Advanced Crash Course (2026)</option>
                  <option>NEET Two-Year Classroom Program (2026-27)</option>
                  <option>JEE Dropper / Long-Term Batch</option>
                  <option>Class 9th / 10th Integrated Foundation</option>
                </select>
              </div>
              <button 
                type="submit" 
                className="sm:col-span-2 mt-2 w-full bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-4 rounded-xl shadow-xl shadow-red-900/40 hover:brightness-110 transition-all text-center text-sm uppercase tracking-wider"
              >
                Submit Counseling Application 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER & CONTACT INFO */}
      <footer id="contact" className="bg-[#060b18] border-t border-slate-900 pt-16 pb-8 text-gray-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="WhatsApp Image 2026-05-24 at 12.04.05 AM.jpeg" 
                alt="Navaakash Logo Footer" 
                className="w-8 h-8 object-contain bg-white rounded-md p-0.5"
              />
              <span className="text-lg font-black tracking-tight text-white">NAVAAKASH INSTITUTE</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Providing stellar academic acceleration blueprints engineered specifically for complex National level testing environments.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Connect Instantly</h4>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-red-500" />
                  <span>+91 7400 30 7400, +91 95015 23898</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>info@navaakashedu.com</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Campus Address</h4>
              <p className="flex items-start gap-2 text-xs leading-relaxed">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Behind Vishal Mega Mart, Pipli Road, Kurukshetra, Haryana - 136118</span>
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© 2026 Navaakash Institute. All Rights Reserved.</p>
          <p>Admissions Open for Session 2026-27.</p>
        </div>
      </footer>

    </div>
  );
}