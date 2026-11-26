import Image from 'next/image'
import bgContainer from '@/assets/bg-container.jpg'

const items = [
	{
		icon: '🎤',
		title: 'Глибокий розбір техніки «драйв»',
		description:
			'Зрозумієш, як працює ця екстрим-техніка, у чому її особливість та як правильно освоїти її без шкоди для голосу.',
	},
	{
		icon: '🛠',
		title: 'Покрокові вправи',
		description:
			'Для поступового розвитку екстрим-звучання, зміцнення голосового апарату та повного контролю над технікою.',
	},
	{
		icon: '🎶',
		title: 'Практика на рок-вправах і піснях',
		description:
			'Навчимося впроваджувати драйв у спів на фрагментах відомих пісень так, щоб це звучало органічно та музично.',
	},
	{
		icon: '📚',
		title: 'PDF-конспекти до кожного уроку',
		description:
			'Ключові моменти, технічні нюанси та корисні поради в зручному форматі, які завжди під рукою.',
	},
	{
		icon: '📩',
		title: 'Зворотний зв’язок від мене',
		description:
			'Я допоможу тобі почути свої помилки, скоригую техніку та підкажу, як досягти потрібного звучання.',
	},
	{
		icon: '🏆',
		title: 'Сертифікат про проходження',
		description:
			'Підтвердження твоїх нових навичок, яке можна додати у портфоліо або використовувати як доказ професійного розвитку.',
	},
]

export default function WhatIncludedSection() {
	return (
		<section className='relative w-full py-16 sm:py-24 overflow-hidden'>
			<Image
				src={bgContainer}
				alt=''
				fill
				sizes='100vw'
				className='object-cover object-center'
			/>
			<div className='absolute inset-0 bg-gradient-to-b from-[#120808] via-black/75 to-[#120808] z-0' />

			<div className='relative z-10 max-w-6xl mx-auto px-4 sm:px-6'>
				<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-14'>
					<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
						Наповнення
					</p>
					<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
						Що входить до марафону?
					</h2>
				</div>

				<div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
					{items.map(item => (
						<div
							key={item.title}
							className='rounded-2xl bg-black/65 backdrop-blur-md border border-white/10 hover:border-amber-500/45 p-6 transition-all duration-300 hover:-translate-y-0.5'
						>
							<div className='w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-2xl mb-4'>
								{item.icon}
							</div>
							<h3 className='text-base sm:text-lg font-bold text-white mb-2.5 leading-snug'>
								{item.title}
							</h3>
							<p className='text-sm sm:text-base text-white/75 leading-relaxed'>
								{item.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
