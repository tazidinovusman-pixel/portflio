import React, { useState, useEffect } from 'react';
import { Moon, Sun, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import osman from './assets/osman.png'

const translations = {
  ru: {
    about: "Меня зовут Осман, я профессиональный Frontend разработчик. Специализируюсь на создании высокопроизводительных, эстетичных и интуитивно понятных интерфейсов.",
    interests: "Интересы",
    tools: "Стек технологий",
    projects: "Мои проекты",
    lang: "Владение языками",
    contact: "Связаться со мной",
    visit: "Смотреть"
  },
  ky: {
    about: "Менин атым Осман, мен профессионал Frontend иштеп чыгуучумун. Жогорку өндүрүмдүүлүктөгү, эстетикалык жана интуитивдик интерфейстерди түзүүгө адистешкенмин.",
    interests: "Кызыгуулар",
    tools: "Технологиялар",
    projects: "Менин долбоорлорум",
    lang: "Тил билүүсү",
    contact: "Байланышуу",
    visit: "Ачуу"
  },
  en: {
    about: "My name is Osman, a professional Frontend Developer. I specialize in building high-performance, aesthetic, and intuitive user interfaces.",
    interests: "Interests",
    tools: "Tech Stack",
    projects: "Featured Projects",
    lang: "Languages",
    contact: "Get in touch",
    visit: "View"
  },
  tr: {
    about: "Benim adım Osman, profesyonel bir Frontend Geliştiriciyim. Yüksek performanslı, estetik ve kullanıcı dostu arayüzler geliştirme konusunda uzmanım.",
    interests: "İlgi Alanları",
    tools: "Teknoloji Yığınım",
    projects: "Projelerim",
    lang: "Diller",
    contact: "İletişime geç",
    visit: "İncele"
  }
};

const BentoPortfolio = () => {
  const [lang, setLang] = useState('ru');
  const [darkMode, setDarkMode] = useState(true);
// Эта магия переключает цвет ВСЕГО экрана
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#080808] text-zinc-900 dark:text-zinc-100 p-4 font-sans transition-colors duration-500">
      
      {/* Панель управления */}
      <div className="max-w-4xl mx-auto flex justify-between mb-6 bg-white dark:bg-zinc-900 p-3 rounded-2xl shadow-sm border dark:border-zinc-800 transition-colors">
        <div className="flex gap-2">
          {['ru', 'ky', 'en', 'tr'].map((l) => (
            <button 
              key={l} 
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-lg text-xs uppercase font-bold transition-all ${lang === l ? 'bg-blue-500 text-white' : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:ring-2 ring-blue-500 transition-all text-zinc-600 dark:text-zinc-300"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <motion.div 
        layout
        className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4"
      >
        {/* ФОТО */}
        <div className="md:col-span-4 aspect-square bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-2 overflow-hidden shadow-sm transition-colors">
          <img 
            src={osman} 
            alt="Osman" 
            className="w-full h-full object-cover rounded-[2.2rem]" 
          />
        </div>

        {/* ОПИСАНИЕ */}
        <div className="md:col-span-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-8 flex items-center shadow-sm transition-colors">
          <p className="text-xl md:text-2xl font-light italic leading-relaxed text-zinc-600 dark:text-zinc-300">
            "{t.about}"
          </p>
        </div>

       
        {/* СТЕК (ТЕХНОЛОГИИ) */}
        <div className="md:col-span-5 bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-6 shadow-sm transition-colors">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">{t.tools}</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'HTML5', icon: 'https://cdn.simpleicons.org/html5/E34F26' },
             { name: 'CSS3', icon: 'https://skillicons.dev/icons?i=css' },
              { name: 'JS', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
              { name: 'React', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
              { name: 'Tailwind', icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
              { name: 'Git', icon: 'https://cdn.simpleicons.org/git/F05032' }
            ].map((tool) => (
              <div key={tool.name} className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800">
                  <img 
                    src={tool.icon} 
                    alt={tool.name} 
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-200 transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* ПРОЕКТЫ */}
       {/* ПРОЕКТЫ */}
        <div className="md:col-span-7 bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-6 shadow-sm transition-colors">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">{t.projects}</h3>
          <div className="space-y-4">
            {[
              { 
                name: "NiceHome", 
                desc: "Real Estate Platform • React", 
                link: "https://nicehome-iota.vercel.app",
                icon: "NH" 
              },
              { 
                name: "Anime DPI", 
                desc: "Anime Database • JS", 
                link: "https://tazidinovusman-pixel.github.io/DPIrabota/",
                icon: "AD"
              },
              { 
                name: "Future Project", 
                desc: "Coming Soon • Next.js", 
                link: "#",
                icon: "🚀"
              }
            ].map((project, index) => (
              <a 
                key={index} 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex justify-between items-center p-4 rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all cursor-pointer border dark:border-zinc-700/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white font-bold italic">
                    {project.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-100">{project.name}</h4>
                    <p className="text-xs text-zinc-500">{project.desc}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-500 uppercase flex items-center gap-1">
                  {t.visit}
                  <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-6 shadow-sm transition-colors">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">{t.lang}</h3>
          <div className="space-y-3">
             <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/30 p-3 rounded-2xl">
               <span className="font-medium text-sm">English</span>
               <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-700 rounded-full text-[10px] font-bold">A2</span>
             </div>
             <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/30 p-3 rounded-2xl">
               <span className="font-medium text-sm">Türkçe</span>
               <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-700 rounded-full text-[10px] font-bold">C1</span>
             </div>
             <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/30 p-3 rounded-2xl">
               <span className="font-medium text-sm italic">Русский / Кыргызча</span>
               <span className="px-3 py-1 bg-blue-500/10 text-blue-500 rounded-full text-[10px] font-bold uppercase tracking-tighter">Native</span>
             </div>
          </div>
        </div>

        <div className="md:col-span-6 bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 p-6 shadow-sm flex flex-col justify-between gap-4 transition-colors">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">{t.contact}</h3>
          <div className="flex flex-wrap gap-4 justify-center py-4">
             {['TG', 'INST', 'WA', 'GIT'].map(social => (
               <div key={social} className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center font-black text-[10px] hover:bg-blue-500 hover:text-white transition-all cursor-pointer">
                 {social}
               </div>
             ))}
          </div>
          <div className="text-center font-mono text-sm text-zinc-500 tracking-tighter border-t dark:border-zinc-800 pt-4">
            +996 505 051 065
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default BentoPortfolio;