export default function ExamplesSection() {
	return (
		<section
			id='examples'
			className='scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'
		>
			<div className='text-center max-w-2xl mx-auto mb-8 sm:mb-10'>
				<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
					Почуй результат
				</p>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold leading-tight'>
					Приклади того, чому ми будемо вчитися
				</h2>
			</div>

			<div className='relative rounded-2xl p-[1.5px] bg-gradient-to-br from-[#ffb52c]/60 via-orange-500/30 to-transparent shadow-[0_20px_60px_rgba(0,0,0,0.65)]'>
				<div className='aspect-video w-full overflow-hidden rounded-[15px] bg-black'>
					<iframe
						className='w-full h-full'
						src='https://www.youtube.com/embed/7Fq5wm7-FcA'
						title='Приклади драйву'
						allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
						referrerPolicy='strict-origin-when-cross-origin'
						allowFullScreen
					/>
				</div>
			</div>
		</section>
	)
}
