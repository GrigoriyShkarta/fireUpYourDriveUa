'use client'

import { useState } from 'react'
import Image from 'next/image'

import faqFire from '@/assets/faq_fire.jpg'
import bonus from '@/assets/bonus.jpg'
import lesson1 from '@/assets/lesson1.jpg'
import lesson2 from '@/assets/lesson2.jpg'
import lesson3 from '@/assets/lesson3.jpg'
import lesson4 from '@/assets/lesson4.jpg'
import lesson5 from '@/assets/lesson5.jpg'

const programData = [
	{
		badge: 'Бонус',
		icon: '🔬',
		title: 'Бонусний урок «Механіка екстриму»',
		img: bonus,
		answer:
			'Зрозумієш, як працює екстрим з точки зору анатомії та фізіології. Цей урок розкриває, що насправді відбувається в тілі під час екстремального вокалу. Обов’язково до перегляду для усвідомленого співу!',
	},
	{
		badge: 'Урок 1',
		icon: '🎥',
		title: '«Надскладкові структури»',
		img: lesson1,
		answer:
			'Практичне відео з вправою, яка допоможе відчути та правильно задіяти роботу надскладкових структур. Ідеально для розвитку контролю та усвідомлення звучання!',
	},
	{
		badge: 'Урок 2',
		icon: '🎯',
		title: '«Драйв: знаходження»',
		img: lesson2,
		answer:
			'Розкриєш потужну вокальну техніку «драйв» — дізнаєшся, як робиться ця техніка та отримаєш цілих сім ефективних способів, як її знайти.',
	},
	{
		badge: 'Урок 3',
		icon: '🔥',
		title: '«Драйв: закріплення»',
		img: lesson3,
		answer:
			'Навчишся застосовувати техніку на голосних, приголосних та складах. Багато практики для глибокого засвоєння.',
	},
	{
		badge: 'Урок 4',
		icon: '🎼',
		title: '«Драйв: стабілізація»',
		img: lesson4,
		answer:
			'Навчишся контролювати драйв у вокальних фразах українською та англійською під стилізовані рок-вправи. Твоя техніка стане впевненою, стабільною і музичною.',
	},
	{
		badge: 'Урок 5',
		icon: '🎤',
		title: '«Драйв: практика на піснях»',
		img: lesson5,
		answer:
			'Переходимо до головного — використовуємо техніку драйв у піснях. Відчуєш, як твій вокал заграє новими фарбами!',
	},
]

export default function Overview() {
	const [openIndex, setOpenIndex] = useState<number | null>(0)

	const toggleQuestion = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	return (
		<section
			id='program'
			className='scroll-mt-20 relative w-full py-16 sm:py-24 overflow-hidden'
		>
			<Image
				src={faqFire}
				alt=''
				fill
				sizes='100vw'
				className='object-cover object-center'
			/>
			<div className='absolute inset-0 bg-gradient-to-b from-[#120808] via-black/80 to-[#120808] z-0' />

			<div className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6'>
				<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
					<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
						Програма навчання
					</p>
					<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
						ЗМІСТ МАРАФОНУ
					</h2>
				</div>

				<div className='space-y-3.5'>
					{programData.map((item, index) => {
						const isOpen = openIndex === index
						return (
							<div
								key={item.title}
								className={`rounded-2xl overflow-hidden border backdrop-blur-md transition-colors duration-200 ${
									isOpen
										? 'bg-black/80 border-amber-500/50 shadow-lg shadow-orange-950/30'
										: 'bg-black/65 border-white/10 hover:border-white/25'
								}`}
							>
								<button
									type='button'
									onClick={() => toggleQuestion(index)}
									aria-expanded={isOpen}
									className='flex items-center justify-between gap-3 w-full p-4 sm:p-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb52c]'
								>
									<div className='flex items-center gap-3 sm:gap-4 min-w-0'>
										<span className='shrink-0 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-[#ffb52c] text-xs font-bold uppercase tracking-wide'>
											{item.badge}
										</span>
										<span className='text-sm sm:text-base md:text-lg font-semibold text-white leading-snug'>
											<span className='mr-1.5' aria-hidden='true'>
												{item.icon}
											</span>
											{item.title}
										</span>
									</div>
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
										<div className='px-4 pb-5 sm:px-5 sm:pb-6 pt-1 border-t border-white/10 grid md:grid-cols-[280px_1fr] gap-4 sm:gap-6 items-center'>
											<div className='relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black'>
												<Image
													src={item.img}
													alt={item.title}
													fill
													sizes='(max-width: 768px) 100vw, 280px'
													className='object-cover'
												/>
											</div>
											<p className='text-sm sm:text-base text-white/85 leading-relaxed'>
												{item.answer}
											</p>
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
