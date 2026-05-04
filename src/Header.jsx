import React from 'react'
import bgImage from './assets/Images/img.png'

export default function Header() {
  return (
    <div className="min-h-screen bg-gray-900 font-sans">
         {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 bg-gray-900 bg-opacity-95 fixed top-0 left-0 right-0 z-50 border-b border-gray-700">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-blue-500 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-blue-500 opacity-80" />
          </div>
          <div className="leading-tight">
            <div className="text-white font-bold text-sm tracking-widest">ALIANCE</div>
            <div className="text-gray-400 text-xs tracking-widest">PRODUCTION</div>
          </div>
        </div>
 
        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-300 text-sm">
          <a href="#" className="hover:text-white transition-colors">О компании</a>
          <a href="#" className="hover:text-white transition-colors">Контрактное производство</a>
          <a href="#" className="hover:text-white transition-colors">Собственные торговые марки</a>
          <a href="#" className="hover:text-white transition-colors">Новости</a>
          <a href="#" className="hover:text-white transition-colors">Контакты</a>
        </div>
 
        {/* Right Side */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-white text-sm">
            <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+7 (499) 686-10-14</span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2.5 transition-colors">
            Получить консультацию
          </button>
        </div>
      </nav>
 
      {/* HERO SECTION */}
      <div className="relative h-screen flex flex-col justify-center overflow-hidden pt-16">
        {/* Background Image Simulation */}
        <div
          className="absolute inset-0 bg-cover bg-center z-10"
          style={{
            backgroundImage: `url(${bgImage})`
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gray-900 bg-opacity-70" />
 
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-8 mb-[150px]">
          <div className="w-12 h-0.5 bg-blue-500 mb-8" />
 
          <h1 className="text-white text-5xl font-black uppercase leading-tight tracking-wide mb-6">
            Комплексное обеспечение товарами<br />
            и расходными материалами бизнеса
          </h1>
 
          <p className="text-gray-300 text-sm max-w-md leading-relaxed mb-10">
            Высокий уровень вовлечения представителей целевой аудитории является четким
            доказательством простого факта: высококачественный прототип будущего проекта
            напрямую зависит от анализа существующих паттернов поведения.
          </p>
 
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 transition-colors text-sm tracking-wide">
            Подробнее о компании
          </button>
        </div>
 
        {/* Bottom Stats Bar */}
        
      </div>
 

 <div className="absolute bottom-0 left-0 right-0   bg-opacity-10 backdrop-blur-sm border-t border-white border-opacity-10  z-20">
          <div className="max-w-5xl mx-auto px-8 py-6  flex items-start justify-between ">
 
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-white text-xs leading-snug">Непрерывная работа<br />с 2017 года</p>
            </div>
 
            <div className="w-px bg-white bg-opacity-20 self-stretch" />
 
            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-white text-xs leading-snug">Вся продукция<br />сертифицирована</p>
            </div>
 
            <div className="w-px bg-white bg-opacity-20 self-stretch" />
 
            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <p className="text-white text-xs leading-snug">Контроль качества<br />на всех этапах</p>
            </div>
 
            <div className="w-px bg-white bg-opacity-20 self-stretch" />
 
            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <p className="text-white text-xs leading-snug">Возможны поставки<br />по всей России</p>
            </div>
 
            <div className="w-px bg-white bg-opacity-20 self-stretch" />
 
            {/* Stat 5 */}
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <p className="text-white text-xs leading-snug">Оперативное<br />производство</p>
            </div>
 
          </div>
        </div>
    </div>
  )
}
