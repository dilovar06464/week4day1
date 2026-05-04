import React from 'react'
import img1 from "../src/assets/Images/__400 1.png"
import Crud from './components/Crud'

export default function Footer() {
  return (
     <div className="w-full font-sans">
 
<Crud />


   
      
  <div className="w-full font-sans">
 
      {/* ── TOP BAR ── белый фон */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-8 py-5 flex flex-wrap items-center justify-between gap-4">
 
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-blue-600 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                <polygon points="20,7 33,29 7,29" fill="none" stroke="#2563eb" strokeWidth="2.5" />
                <text x="20" y="24" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#2563eb" fontFamily="sans-serif">AP</text>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-xs font-black text-gray-900 uppercase tracking-widest">ALIANCE</div>
              <div className="text-xs text-gray-400 uppercase tracking-widest">PRODUCTION</div>
            </div>
          </div>
 
          {/* Phone */}
          <a href="tel:+74996861014" className="text-xl md:text-2xl font-black text-gray-900 hover:text-blue-600 transition tracking-tight">
            +7 (499) 686-10-14
          </a>
 
          {/* Address */}
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>г. Москва, Холодильный пер. 4/1Ж</span>
          </div>
 
          {/* Email */}
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href="mailto:astragmex@albliance.ru" className="hover:text-blue-500 transition">
              astragmex@albliance.ru
            </a>
          </div>
 
          {/* Social icons */}
          <div className="flex gap-2">
            <a href="#" className="w-7 h-7 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-600 transition text-xs font-bold">
              ВК
            </a>
            <a href="#" className="w-7 h-7 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-pink-500 transition">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
 
      {/* ── MAIN FOOTER ── тёмно-серый фон */}
      <footer className="bg-white text-gray-600 pt-10 pb-6 px-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
 
          {/* Links grid */}
          <div className="grid grid-cols-4 gap-8 mb-10">
 
            {/* Col 1 — Контрактное производство */}
            <div className="flex flex-col gap-2.5">
              <span className="text-gray-900 text-xs font-semibold mb-1">Контрактное производство</span>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Автомобильная химия</a>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Бытовая химия</a>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Дезинфицирующих средств</a>
            </div>
 
            {/* Col 2 — Пищевые аэрозоли */}
            <div className="flex flex-col gap-2.5">
              <span className="text-gray-900 text-xs font-semibold mb-1">Пищевые аэрозоли</span>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Косметическая продукция</a>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Краски аэрозольные</a>
            </div>
 
            {/* Col 3 — Собственные марки */}
            <div className="flex flex-col gap-2.5">
              <span className="text-gray-900 text-xs font-semibold mb-1">Собственные марки</span>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Автохимия AG-Tech</a>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Автохимия АР</a>
            </div>
 
            {/* Col 4 — О компании */}
            <div className="flex flex-col gap-2.5">
              <span className="text-gray-900 text-xs font-semibold mb-1">О компании</span>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Новости</a>
              <a href="#" className="text-gray-500 text-xs hover:text-gray-900 transition">Контакты</a>
            </div>
 
          </div>
 
          {/* Bottom bar */}
          <div className="border-t border-gray-200 pt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-gray-400 text-xs">© 2023 «Alliance Production» Все права защищены.</span>
            <a href="#" className="text-gray-400 text-xs hover:text-gray-700 transition">Политика конфиденциальности</a>
            <div className="flex items-center gap-1 text-gray-400 text-xs">
              <span>Сделано с</span>
              <span className="font-black text-gray-900 tracking-widest ml-1">RUSO</span>
            </div>
          </div>
 
        </div>
      </footer>
    </div>
     
    </div>
  )
}
