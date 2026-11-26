export default function ForWhomSection() {
	return (
		<section
			id='for-whom'
			className='scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'
		>
			<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
				<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
					Аудиторія
				</p>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
					Кому підійде марафон?
				</h2>
			</div>

			<div className='grid md:grid-cols-2 gap-5 sm:gap-6'>
				<div className='rounded-2xl bg-[#1d1010] border border-white/10 hover:border-amber-500/40 p-6 sm:p-8 transition-colors'>
					<div className='w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[#ffb52c] mb-5'>
						<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' />
						</svg>
					</div>
					<h3 className='text-lg sm:text-xl font-bold text-white mb-3'>
						Вокалістам середнього та просунутого рівня
					</h3>
					<p className='text-sm sm:text-base text-white/80 leading-relaxed'>
						Які хочуть додати своєму голосу потужності, драйву та хрипотци, не
						втрачаючи контролю та безпеки.
					</p>
				</div>

				<div className='rounded-2xl bg-[#1d1010] border border-white/10 hover:border-amber-500/40 p-6 sm:p-8 transition-colors'>
					<div className='w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-[#ffb52c] mb-5'>
						<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' />
						</svg>
					</div>
					<h3 className='text-lg sm:text-xl font-bold text-white mb-3'>
						Викладачам вокалу
					</h3>
					<p className='text-sm sm:text-base text-white/80 leading-relaxed'>
						Які прагнуть глибше зрозуміти екстрим-техніки та навчитися ефективно
						передавати їх своїм учням.
					</p>
				</div>

				<div className='md:col-span-2 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-600/15 to-red-600/15 border border-amber-500/35 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4'>
					<div className='w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#ffb52c] to-orange-500 flex items-center justify-center text-black font-bold text-xl shadow-lg shadow-orange-500/20'>
						🔥
					</div>
					<p className='text-sm sm:text-base md:text-lg text-white/95 leading-relaxed'>
						Якщо ти хочеш розширити можливості свого вокалу, освоїти
						контрольований драйв і зробити свій голос яскравішим, впевненішим і
						роковішим —{' '}
						<span className='text-[#ffb52c] font-semibold'>
							цей марафон для тебе!
						</span>
					</p>
				</div>
			</div>
		</section>
	)
}
