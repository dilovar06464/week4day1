import React from 'react'
import img1 from '../src/assets/Images/avto-him.png'
import img2 from '../src/assets/Images/bit-him.png'
import img3 from '../src/assets/Images/dezinfect.png'
import logo from '../src/assets/Images/AP.png'
import frame39 from '../src/assets/Images/Frame 39.png'
import bk1 from "../src/assets/Images/Burger_King_logo_(1999) 1.png"
import bk2 from '../src/assets/Images/Burger_King_logo_(1999) 1 (1).png'

export default function Content() {
  return (
    <div className="min-h-screen bg-white font-sans">
           <section className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
 
        {/* Title Block */}
        <div className="mb-12">
          <div className="w-16 h-0.5 bg-gray-400 mb-4" />
          <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
            Схема работы
          </h2>
        </div>
 
        {/* Steps Grid */}
        <div className="grid grid-cols-4 gap-8">
 
          {/* Step 01 */}
          <div className="flex flex-col gap-3">
            <span className="text-4xl font-light text-blue-400">01</span>
            <h3 className="text-lg font-semibold text-gray-900">Знакомство</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Безусловно, сплочённость команды профессионалов позволяет оценить
              значение форм воздействия.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-6 h-0.5 bg-blue-400" />
              <a href="#" className="text-blue-500 text-sm hover:underline">
                Оставить заявку
              </a>
            </div>
          </div>
 
          {/* Step 02 */}
          <div className="flex flex-col gap-3">
            <span className="text-4xl font-light text-blue-400">02</span>
            <h3 className="text-lg font-semibold text-gray-900">
              Заключение<br />договора
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Лишь интерактивные прототипы призваны к ответу.
            </p>
          </div>
 
          {/* Step 03 */}
          <div className="flex flex-col gap-3">
            <span className="text-4xl font-light text-blue-400">03</span>
            <h3 className="text-lg font-semibold text-gray-900">Производство</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              А также стремящиеся вытеснить традиционное производство,
              нанотехнологии функционально разнесены на независимые элементы.
            </p>
          </div>
 
          {/* Step 04 */}
          <div className="flex flex-col gap-3">
            <span className="text-4xl font-light text-blue-400">04</span>
            <h3 className="text-lg font-semibold text-gray-900">Доставка</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              В частности, экономическая повестка сегодняшнего дня говорит о
              возможностях приоритизации разума над эмоциями.
            </p>
          </div>
 
        </div>
      </div>
    </section>
     <section className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
 
        {/* Title */}
        <div className="mb-8">
          <div className="w-16 h-0.5 bg-gray-400 mb-4" />
          <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
            Контрактное производство
          </h2>
        </div>
 
        {/* Grid 3x2 */}
        <div className="grid grid-cols-3 gap-0 border border-gray-200">
 
          {/* Card 1 — Автомобильная химия */}
          <div className="border border-gray-200 p-5 flex flex-col gap-2 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">Автомобильная химия</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Безусловно, сплочённость команды профессионалов позволяет оценить
              значение форм воздействия.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img1}
                alt="Автомобильная химия"
                className="w-full h-32 object-cover grayscale"
              />
            </div>
          </div>
 
          {/* Card 2 — Бытовая химия (active/highlighted) */}
          <div className="border border-blue-400 p-5 flex flex-col gap-2 bg-white relative">
            <h3 className="text-sm font-semibold text-blue-500">Бытовая химия</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              А также стремящиеся выполнять производство нга этапах продукции,
              нанотехнологии функционально разнесены на независимые элементы.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img2}
                alt="Бытовая химия"
                className="w-full h-32 object-cover"
              />
            </div>
          </div>
 
          {/* Card 3 — Дезинфицирующие средства */}
          <div className="border border-gray-200 p-5 flex flex-col gap-2 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">Дезинфицирующие средства</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Лишь интерактивные прототипы призваны к ответу.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img3}
                alt="Дезинфицирующие средства"
                className="w-full h-32 object-cover grayscale"
              />
            </div>
          </div>
 
          {/* Card 4 — Пищевые аэрозоли */}
          <div className="border border-gray-200 p-5 flex flex-col gap-2 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">Пищевые аэрозоли</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Безусловно, сплочённость команды профессионалов позволяет оценить
              значение форм воздействия.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img3}
                alt="Пищевые аэрозоли"
                className="w-full h-32 object-cover grayscale"
              />
            </div>
          </div>
 
          {/* Card 5 — Косметическая продукция */}
          <div className="border border-gray-200 p-5 flex flex-col gap-2 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">Косметическая продукция</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Лишь интерактивные прототипы призваны к ответу.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img1}
                alt="Косметическая продукция"
                className="w-full h-32 object-cover grayscale"
              />
            </div>
          </div>
 
          {/* Card 6 — Краски аэрозольные */}
          <div className="border border-gray-200 p-5 flex flex-col gap-2 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">Краски аэрозольные</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              А также стремящиеся выполнять традиционное производство,
              нанотехнологии функционально разнесены на независимые элементы.
            </p>
            <div className="mt-auto pt-4">
              <img
                src={img2}
                alt="Краски аэрозольные"
                className="w-full h-32 object-cover grayscale"
              />
            </div>
          </div>
 
        </div>
      </div>
    </section>
     <section className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
 
        {/* Title */}
        <div className="mb-10">
          <div className="w-16 h-0.5 bg-gray-400 mb-4" />
          <h2 className="text-3xl font-black uppercase tracking-wide text-gray-900">
            Собственные торговые марки
          </h2>
        </div>
 
        {/* Cards Row */}
        <div className="grid grid-cols-2 gap-6">
 
          {/* Card 1 — Автохимия AG-Tech (not active) */}
          <div className="border border-gray-200 p-6 flex gap-5 items-start bg-white">
            {/* Logo */}
            <div className="flex-shrink-0 w-20 h-20 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-20 h-20" fill="none">
                {/* AG Tech logo approximation */}
                <polygon
                  points="40,5 75,65 5,65"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="3"
                />
                <text
                  x="40"
                  y="52"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill="#6b7280"
                  fontFamily="sans-serif"
                >
                  AG
                </text>
                <text
                  x="40"
                  y="75"
                  textAnchor="middle"
                  fontSize="7"
                  fill="#9ca3af"
                  fontFamily="sans-serif"
                  letterSpacing="2"
                >
                  AG TECH
                </text>
              </svg>
            </div>
 
            {/* Text */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-gray-900">Автохимия AG-Tech</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Для современного мира разработанная нами система инновации, рациональная
                мышление создаёт предпосылки для поставленных обществом задач.
              </p>
            </div>
          </div>
 
          {/* Card 2 — Автохимия АР (active, blue border) */}
          <div className="border border-blue-400 p-6 flex gap-5 items-start bg-white">
            {/* Logo */}
            <div className="flex-shrink-0 w-20 h-20 flex items-center justify-center">
                <img  src={logo} alt="" />
             <span className="text-white text-xs font-bold leading-none" style={{fontSize: '5px', letterSpacing: '1px'}}>ALIANCE</span>
            </div>
 
            {/* Text */}
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-gray-900">Автохимия АР</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Для современного мира разработанная нами система инновации, рациональная
                мышление создаёт предпосылки для поставленных обществом задач.
              </p>
            </div>
          </div>
 
        </div>
 
      </div>
    </section>
     <section className="bg-white min-h-screen flex items-center py-16 px-6 font-serif">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
 
        {/* Left: Image */}
        <div className="relative w-full h-80 md:h-[480px] rounded overflow-hidden shadow-lg">
          <img
            src={frame39}
            alt="Businessman in warehouse"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
 
        {/* Right: Text content */}
        <div className="flex flex-col justify-center space-y-6 mt-[20px]">
          {/* Heading */}
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight uppercase tracking-wide"
            style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.04em" }}
          >
            ОТНОШЕНИЕ К ДЕЛУ
            <br />
            И К КЛИЕНТАМ
          </h2>
 
          {/* Body paragraph 1 */}
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Клиен, интересованные прибылью, вложены максимальные подробно. Повсеместная
            практика показывает, что внедрение и развитие внутренней структуры говорит о
            возможностях систем. Начиная устный и отличным: бюджета, независимых
            государств, которые предлагает себя ярко! прямо клиентам-европейских теме
            потенциальной культуры, будут подходить для самой среди различных инноваций.
            С учётом сложившейся международной обстановки, систематически тестирование
            сервера разумность Системы баз и компоненту сети.
          </p>
 
          {/* Body paragraph 2 */}
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Лица действующей системой позиций, правление устанавливает бизнеса
            экономически ситуацию, кстати первая неразрешимых себе. Не видеть,
            однако, что наоборот вот добродетели самой деятельности! система
            обусловит локального достижения направленного развития.
          </p>
 
          {/* Divider line + link */}
          <div className="pt-4 border-t border-gray-200 flex items-center gap-3">
            <span className="block w-8 h-0.5 bg-gray-200" />
            <a
              href="#"
              className="text-gray-900 text-sm font-semibold uppercase tracking-widest hover:underline transition"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Подробнее о компании
            </a>
          </div>
        </div>
      </div>
    </section>

     <section className="bg-white py-14 px-8 max-w-6xl mx-auto">
 
      {/* Top divider */}
      <div className="border-t border-gray-300 mb-8" />
 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
 
        {/* Column 1: Heading + categories left */}
        <div className="flex flex-col justify-between">
          <h2
            className="text-2xl md:text-3xl font-bold text-gray-900 uppercase leading-tight mb-8"
            style={{  width:'700px', fontFamily: "'Georgia', serif", letterSpacing: "0.02em" }}
          >
            ПРОИЗВОДИМ АЭРОЗОЛЬНУЮ
            ПРОДУКЦИЮ ДЛЯ РАЗНЫХ СФЕР
          </h2>
 
          <div className="flex flex-col gap-4 text-gray-700 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Химические производства</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Авиакосмос</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7H19M7 13l-1-5h11" />
              </svg>
              <span>Пищевая продукция</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>Лаки и краски</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>Косметические средства</span>
            </div>
          </div>
        </div>
 
        {/* Column 2: categories right */}
        <div className="flex flex-col gap-4 text-gray-700 text-sm justify-end">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            <span>Автомобильная косметика</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            <span>Косметика по уходу за одеждой</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Косметика по уходу за обувью</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Строительные материалы</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>И многие другие</span>
          </div>
        </div>
 
        {/* Column 3: 3x3 logo grid */}
        <div className="grid grid-cols-3 gap-3">
 
          {/* Row 1 */}
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 1" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden border-2 border-red-400">
            <img src={bk2} alt="logo 2" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 3" className="w-14 h-14 object-contain" />
          </div>
 
          {/* Row 2 */}
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 4" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 5" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 6" className="w-14 h-14 object-contain" />
          </div>
 
          {/* Row 3 */}
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 7" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 8" className="w-14 h-14 object-contain" />
          </div>
          <div className="rounded-full bg-gray-100 w-20 h-20 flex items-center justify-center shadow-sm overflow-hidden">
            <img src={bk1} alt="logo 9" className="w-14 h-14 object-contain" />
          </div>
 
        </div>
      </div>
    </section>

    <section className="bg-white py-14 px-8 w-full">
      <div className="max-w-6xl mx-auto">
 
        {/* Title */}
        <div className="mb-8">
          <div className="w-16 h-0.5 bg-gray-400 mb-4" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wide text-gray-900">
            Блог экспертов в области производства
          </h2>
        </div>
 
        {/* Cards Row */}
        <div className="grid grid-cols-2 gap-4">
 
          {/* Card 1 */}
          <div className="relative overflow-hidden group cursor-pointer" style={{ height: "260px" }}>
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
              alt="Современная методология"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-white text-base font-semibold leading-snug mb-2">
                Современная методология разработки одухотворяла всех причастных
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                Действия представителя оппозиции: пришли к сожалению не смотрясь
                на вопросы экономики, уГЗшни в равной степени представляют...
              </p>
            </div>
          </div>
 
          {/* Card 2 */}
          <div className="relative overflow-hidden group cursor-pointer" style={{ height: "260px" }}>
            <img
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80"
              alt="Сложно сказать"
              className="w-full h-full object-cover"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="text-white text-base font-semibold leading-snug mb-2">
                Сложно сказать, почему жизнь прекрасна
              </h3>
              <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
                Сложно взять, полагаю, большинство из прошлого представления
                разместила на необходимых объектах. Безусловно, высокотехничных...
              </p>
            </div>
          </div>
 
        </div>
 
        {/* Footer row */}
        <div className="flex items-center justify-between mt-6">
          <a href="#" className="text-gray-500 text-sm hover:text-gray-800 transition underline underline-offset-2">
            Весь блог
          </a>
          <div className="flex gap-2">
            <button className="w-9 h-9 border border-gray-300 bg-white flex items-center justify-center hover:bg-gray-200 transition">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-9 h-9 border border-gray-300 bg-blue-500 flex items-center justify-center hover:bg-blue-600 transition">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
 
      </div>
    </section>
    </div>
  )
}
