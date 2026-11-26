export default function StudentCase() {
	return (
		<section className='py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'>
			<div className='rounded-3xl bg-[#1a0d0d] border border-white/10 p-6 sm:p-10 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-center'>
				<div className='text-center md:text-left'>
					<span className='inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-semibold mb-4'>
						🔥 Реальний результат
					</span>
					<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-4'>
						Кейс учениці
					</h2>
					<p className='text-base sm:text-lg text-white/85 leading-relaxed mb-6'>
						Надихаюча історія з нашого марафону. Подивись, як змінилося
						звучання голосу завдяки покроковій системі та правильній техніці
						драйву!
					</p>
					<div className='flex flex-wrap justify-center md:justify-start gap-2.5 text-xs sm:text-sm text-white/80'>
						<span className='px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10'>
							✓ Безпечний екстрим
						</span>
						<span className='px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10'>
							✓ Потужна подача
						</span>
						<span className='px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10'>
							✓ Контроль у піснях
						</span>
					</div>
				</div>

				<div className='w-full max-w-[300px] sm:max-w-[330px] mx-auto'>
					<div className='relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-[#ffb52c]/60 shadow-[0_16px_50px_rgba(0,0,0,0.65)] bg-black'>
						<iframe
							className='w-full h-full'
							src='https://www.youtube.com/embed/E0Q9h0268Nw'
							title='Кейс: учасниця марафону'
							allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
							referrerPolicy='strict-origin-when-cross-origin'
							allowFullScreen
						/>
					</div>
				</div>
			</div>
		</section>
	)
}
