import Image from 'next/image'
import startBg from '@/assets/start.jpg'
import endBg from '@/assets/end.jpg'

const pointA = [
	'Хочуть додати драйв у вокал, але не знають з чого почати.',
	'Пробували робити хрип, але звучить нестабільно, не так, як у професіоналів.',
	'Виникає дискомфорт, напруження або швидка втома голосу.',
	'Впевнені, що драйв шкідливий або потребує природного «хрипкого» голосу.',
	'Не знають, як впровадити драйв у пісні, щоб він звучав органічно.',
]

const pointB = [
	'Розуміють механіку драйву та знають, як його контролювати без шкоди для голосу.',
	'Вміють робити чистий, потужний драйв, який звучить професійно та виразно.',
	'Навчилися впроваджувати драйв у пісні, роблячи звучання більш емоційним та впевненим.',
	'Відчувають свободу у вокалі та впевненість у своїх можливостях.',
]

export default function PathSection() {
	return (
		<section className='py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'>
			<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
				<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
					Трансформація
				</p>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
					Шлях учасників марафону
				</h2>
			</div>

			<div className='grid md:grid-cols-2 gap-6 sm:gap-8'>
				{/* Точка А */}
				<div className='relative rounded-2xl overflow-hidden border border-red-500/35 shadow-xl flex flex-col'>
					<Image
						src={startBg}
						alt=''
						fill
						sizes='(max-width: 768px) 100vw, 50vw'
						className='object-cover object-center'
					/>
					<div className='absolute inset-0 bg-gradient-to-b from-black/80 via-[#1a0909]/80 to-black/90 z-0' />

					<div className='relative z-10 p-6 sm:p-8 flex-1'>
						<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-400/30 text-red-300 text-xs font-bold uppercase tracking-wider mb-4'>
							До марафону
						</div>
						<h3 className='text-xl sm:text-2xl font-bold text-white mb-5'>
							Точка А
						</h3>
						<ul className='space-y-3.5 text-sm sm:text-base text-white/85 leading-relaxed'>
							{pointA.map(item => (
								<li key={item} className='flex items-start gap-3'>
									<span className='mt-0.5 w-5 h-5 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 text-xs font-bold'>
										✕
									</span>
									<span>{item}</span>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Точка Б */}
				<div className='relative rounded-2xl overflow-hidden border-2 border-[#ffb52c]/70 shadow-[0_0_40px_rgba(255,181,44,0.15)] flex flex-col'>
					<Image
						src={endBg}
						alt=''
						fill
						sizes='(max-width: 768px) 100vw, 50vw'
						className='object-cover object-center'
					/>
					<div className='absolute inset-0 bg-gradient-to-b from-black/75 via-[#1c1106]/80 to-black/88 z-0' />

					<div className='relative z-10 p-6 sm:p-8 flex-1'>
						<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-[#ffb52c] text-xs font-bold uppercase tracking-wider mb-4'>
							Після марафону
						</div>
						<h3 className='text-xl sm:text-2xl font-bold text-[#ffb52c] mb-5'>
							Точка Б
						</h3>
						<ul className='space-y-3.5 text-sm sm:text-base text-white/95 leading-relaxed'>
							{pointB.map(item => (
								<li key={item} className='flex items-start gap-3'>
									<span className='mt-0.5 w-5 h-5 rounded-full bg-[#ffb52c]/25 text-[#ffb52c] flex items-center justify-center shrink-0 text-xs font-bold'>
										✓
									</span>
									<span>{item}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	)
}
