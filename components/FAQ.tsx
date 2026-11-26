'use client'

import { useState } from 'react'
import Image from 'next/image'
import faqFire from '@/assets/faq_fire.jpg'

const faqData = [
	{
		question: 'Чи можу я взяти участь, якщо я початківець?',
		answer:
			'Марафон розрахований на середній та просунутий рівень. Якщо ти тільки починаєш, то може бути складно проходити цей марафон. Тому раджу спочатку пройти мої марафони по базовим темам.',
	},
	{
		question: 'Чи безпечний драйв для голосу?',
		answer:
			'Так, якщо виконувати його правильно! Я навчу тебе цій техніці без шкоди для голосу.',
	},
	{
		question: 'Що входить у програму марафону?',
		answer:
			'Шість відеоуроків, PDF-конспекти, авторські рок-вправи. Тариф «Преміум» має ще зворотний зв’язок та сертифікат про проходження марафону.',
	},
	{
		question: 'Як відбувається зворотний зв’язок?',
		answer:
			'Ти можеш надсилати свої записи виконання вправ або пісень в Telegram, і я надаватиму персоналізовані рекомендації щодо техніки, звучання та помилок.',
	},
	{
		question: 'Чи потрібне спеціальне обладнання для участі?',
		answer:
			'Достатньо будь-якого пристрою з доступом до інтернету та можливістю запису відео (навіть смартфона).',
	},
	{
		question: 'Чи можна отримати сертифікат?',
		answer:
			'Так, якщо ти обрав тариф «Преміум»! Після успішного завершення марафону ти отримаєш сертифікат, який підтвердить нові навички та знання.',
	},
]

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(0)

	const toggleQuestion = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	return (
		<section
			id='faq'
			className='scroll-mt-20 relative w-full py-16 sm:py-24 overflow-hidden'
		>
			<Image
				src={faqFire}
				alt=''
				fill
				sizes='100vw'
				className='object-cover object-center'
			/>
			<div className='absolute inset-0 bg-gradient-to-b from-[#120808] via-black/82 to-[#0b0404] z-0' />

			<div className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6'>
				<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
					<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
						Відповіді
					</p>
					<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
						ЧАСТІ ЗАПИТАННЯ
					</h2>
				</div>

				<div className='space-y-3.5'>
					{faqData.map((item, index) => {
						const isOpen = openIndex === index
						return (
							<div
								key={item.question}
								className={`rounded-2xl overflow-hidden border backdrop-blur-md transition-colors duration-200 ${
									isOpen
										? 'bg-black/80 border-amber-500/45'
										: 'bg-black/65 border-white/10 hover:border-white/25'
								}`}
							>
								<button
									type='button'
									onClick={() => toggleQuestion(index)}
									aria-expanded={isOpen}
									className='flex items-center justify-between gap-4 w-full p-4 sm:p-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb52c]'
								>
									<span className='text-sm sm:text-base md:text-lg font-semibold text-white leading-snug'>
										{item.question}
									</span>
									<svg
										className={`w-5 h-5 shrink-0 text-[#ffb52c] transition-transform duration-300 ${
											isOpen ? 'rotate-180' : ''
										}`}
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M19 9l-7 7-7-7'
										/>
									</svg>
								</button>

								<div
									className={`grid transition-all duration-300 ease-in-out ${
										isOpen
											? 'grid-rows-[1fr] opacity-100'
											: 'grid-rows-[0fr] opacity-0'
									}`}
								>
									<div className='overflow-hidden'>
										<div className='px-4 pb-5 sm:px-5 sm:pb-6 pt-1 border-t border-white/10 text-sm sm:text-base text-white/80 leading-relaxed'>
											{item.answer}
										</div>
									</div>
								</div>
							</div>
						)
					})}
				</div>
			</div>
		</section>
	)
}
