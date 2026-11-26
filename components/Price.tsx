const commonFeatures = [
	'6 відеоуроків (включно з бонусним)',
	'PDF-конспекти до кожного уроку',
	'Авторські рок-вправи та практика на піснях',
	'Доступ до матеріалів у каналі назавжди',
]

export default function Price() {
	return (
		<section
			id='price'
			className='scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'
		>
			{/* Black Friday header */}
			<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-14'>
				<div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#ffb52c]/20 via-orange-500/20 to-red-600/20 border border-[#ffb52c]/50 text-[#ffb52c] text-xs sm:text-sm font-bold uppercase tracking-widest mb-4 shadow-[0_0_24px_rgba(255,181,44,0.2)]'>
					<span className='w-2 h-2 rounded-full bg-red-500 animate-ping' />
					<span>BLACK FRIDAY • ЧОРНА П’ЯТНИЦЯ</span>
				</div>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
					Святкові ціни на марафон
				</h2>
				<p className='mt-3 text-sm sm:text-base text-white/75'>
					Спеціальна пропозиція з вигодою{' '}
					<span className='text-[#ffb52c] font-semibold'>−500 грн</span> на
					кожний тариф
				</p>
			</div>

			<div className='grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch'>
				{/* Базовий */}
				<div className='relative rounded-3xl bg-gradient-to-b from-[#1f1212] to-[#140a0a] border border-amber-500/25 p-6 sm:p-8 flex flex-col justify-between shadow-xl overflow-hidden'>
					<div className='absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent' />

					<div>
						<div className='flex items-center justify-between gap-2 mb-5'>
							<h3 className='text-xl sm:text-2xl font-bold text-white'>
								Базовий
							</h3>
							<span className='px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-[#ffb52c] text-xs font-extrabold tracking-wide'>
								−25% • −500 грн
							</span>
						</div>

						<div className='mb-6 pb-6 border-b border-white/10'>
							<div className='flex items-center gap-2.5 mb-1'>
								<span className='text-base sm:text-lg text-white/45 line-through font-medium'>
									2000 грн
								</span>
								<span className='text-[11px] uppercase tracking-wider font-bold text-orange-300 bg-orange-500/15 px-2 py-0.5 rounded'>
									Black Friday
								</span>
							</div>
							<div className='flex items-baseline gap-2'>
								<span className='text-4xl sm:text-5xl font-extrabold text-white'>
									1500
								</span>
								<span className='text-lg text-white/75 font-semibold'>грн</span>
							</div>
						</div>

						<ul className='space-y-3 text-sm sm:text-base text-white/85'>
							{commonFeatures.map(feature => (
								<li key={feature} className='flex items-start gap-3'>
									<svg
										className='w-5 h-5 mt-0.5 text-[#ffb52c] shrink-0'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2.2}
											d='M5 13l4 4L19 7'
										/>
									</svg>
									<span>{feature}</span>
								</li>
							))}
							<li className='flex items-start gap-3 text-white/45'>
								<svg
									className='w-5 h-5 mt-0.5 text-white/35 shrink-0'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M6 18L18 6M6 6l12 12'
									/>
								</svg>
								<span>Без зворотного зв’язку</span>
							</li>
							<li className='flex items-start gap-3 text-white/45'>
								<svg
									className='w-5 h-5 mt-0.5 text-white/35 shrink-0'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M6 18L18 6M6 6l12 12'
									/>
								</svg>
								<span>Без сертифікату</span>
							</li>
						</ul>
					</div>

					<a
						href='https://t.me/yana_vocalcoach'
						target='_blank'
						rel='noopener noreferrer'
						className='mt-8 block w-full text-center bg-white/10 hover:bg-[#ffb52c] text-white hover:text-black font-bold py-3.5 px-6 rounded-xl border border-amber-400/30 transition'
					>
						Обрати Базовий за 1500 грн
					</a>
				</div>

				{/* Преміум */}
				<div className='relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-orange-600 via-red-700 to-[#4a0c06] border-2 border-[#ffb52c] text-white flex flex-col justify-between shadow-[0_24px_70px_rgba(234,88,12,0.35)] overflow-hidden'>
					{/* Subtle glow */}
					<div className='pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#ffb52c]/25 blur-3xl' />

					<div className='relative z-10'>
						<div className='flex flex-wrap items-center justify-between gap-2 mb-5'>
							<h3 className='text-xl sm:text-2xl font-bold text-white'>
								Преміум
							</h3>
							<div className='flex items-center gap-2'>
								<span className='px-2.5 py-1 rounded-full bg-black/50 border border-white/20 text-[#ffb52c] text-xs font-extrabold'>
									−500 грн
								</span>
								<span className='px-3 py-1 rounded-full bg-[#ffb52c] text-black text-xs font-extrabold uppercase tracking-wide shadow'>
									🔥 Рекомендовано
								</span>
							</div>
						</div>

						<div className='mb-6 pb-6 border-b border-white/20'>
							<div className='flex items-center gap-2.5 mb-1'>
								<span className='text-base sm:text-lg text-white/65 line-through font-medium'>
									3000 грн
								</span>
								<span className='text-[11px] uppercase tracking-wider font-extrabold text-black bg-[#ffb52c] px-2 py-0.5 rounded'>
									Black Friday
								</span>
							</div>
							<div className='flex items-baseline gap-2'>
								<span className='text-4xl sm:text-5xl font-extrabold text-[#ffb52c] drop-shadow-[0_2px_12px_rgba(255,181,44,0.3)]'>
									2500
								</span>
								<span className='text-lg text-white/90 font-semibold'>грн</span>
							</div>
						</div>

						<ul className='space-y-3 text-sm sm:text-base text-white/95'>
							{commonFeatures.map(feature => (
								<li key={feature} className='flex items-start gap-3'>
									<svg
										className='w-5 h-5 mt-0.5 text-[#ffb52c] shrink-0'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2.4}
											d='M5 13l4 4L19 7'
										/>
									</svg>
									<span>{feature}</span>
								</li>
							))}
							<li className='flex items-start gap-3 font-semibold'>
								<svg
									className='w-5 h-5 mt-0.5 text-[#ffb52c] shrink-0'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2.4}
										d='M5 13l4 4L19 7'
									/>
								</svg>
								<span>Зі зворотним зв’язком на 7 днів з моменту покупки</span>
							</li>
							<li className='flex items-start gap-3 font-semibold'>
								<svg
									className='w-5 h-5 mt-0.5 text-[#ffb52c] shrink-0'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2.4}
										d='M5 13l4 4L19 7'
									/>
								</svg>
								<span>Пріоритетна підтримка</span>
							</li>
							<li className='flex items-start gap-3 font-semibold'>
								<svg
									className='w-5 h-5 mt-0.5 text-[#ffb52c] shrink-0'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2.4}
										d='M5 13l4 4L19 7'
									/>
								</svg>
								<span>Сертифікат про проходження марафону</span>
							</li>
						</ul>
					</div>

					<a
						href='https://t.me/yana_vocalcoach'
						target='_blank'
						rel='noopener noreferrer'
						className='relative z-10 mt-8 block w-full text-center bg-[#ffb52c] hover:bg-amber-300 text-black font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-black/35 transition'
					>
						🔥 Обрати Преміум за 2500 грн
					</a>
				</div>
			</div>

			<p className='text-center mt-8 text-sm sm:text-base text-white/75'>
				✨ Доступ до всіх матеріалів у Telegram-каналі залишається з тобою{' '}
				<span className='text-[#ffb52c] font-semibold'>назавжди</span>
			</p>
		</section>
	)
}
