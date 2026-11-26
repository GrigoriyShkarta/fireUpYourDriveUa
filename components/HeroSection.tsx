import Image from 'next/image'
import headerBg from '@/assets/header_bg.jpeg'

const highlights = [
	{ value: '6', label: 'відеоуроків' },
	{ value: 'PDF', label: 'конспекти до кожного' },
	{ value: '∞', label: 'доступ назавжди' },
]

export default function HeroSection() {
	return (
		<section className='relative w-full min-h-[88svh] sm:min-h-[82vh] flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 text-center'>
			{/* Background image */}
			<Image
				src={headerBg}
				alt='Fire Up Your Drive background'
				fill
				priority
				sizes='100vw'
				className='object-cover object-center scale-105'
			/>

			{/* Layered dark + warm rock gradient overlay */}
			<div className='absolute inset-0 bg-gradient-to-b from-black/75 via-[#170909]/70 to-[#120808] z-0' />
			<div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.18)_0%,transparent_65%)] z-0' />

			{/* Content */}
			<div className='relative z-10 max-w-4xl mx-auto flex flex-col items-center'>
				<span className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-[#ffb52c] text-xs sm:text-sm font-semibold uppercase tracking-widest mb-10 sm:mb-12 backdrop-blur-sm'>
					<span className='w-2 h-2 rounded-full bg-[#ffb52c] animate-pulse' />
					Вокальний марафон
				</span>

				<h1 className='title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.3] text-[#0CC0DF] drop-shadow-[0_6px_24px_rgba(12,192,223,0.35)] pt-2 mb-6'>
					Fire Up Your Drive
				</h1>

				<p className='text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed mb-9'>
					Хочеш додати своєму голосу справжньої рокової хрипотци та звучати
					потужно й впевнено — без напруження та шкоди для зв’язок?
				</p>

				{/* CTA buttons */}
				<div className='flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-12'>
					<a
						href='#price'
						className='w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base sm:text-lg text-black bg-gradient-to-r from-[#ffb52c] via-amber-400 to-orange-500 hover:brightness-110 active:scale-[0.99] transition shadow-[0_0_30px_rgba(255,181,44,0.35)]'
					>
						Приєднатися до марафону
					</a>
					<a
						href='#program'
						className='w-full sm:w-auto px-7 py-4 rounded-xl font-semibold text-base sm:text-lg text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-sm transition'
					>
						Дивитись програму
					</a>
				</div>

				{/* Key highlights strip */}
				<div className='grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-xl pt-6 border-t border-white/15'>
					{highlights.map(item => (
						<div key={item.label} className='flex flex-col items-center'>
							<span className='text-xl sm:text-2xl md:text-3xl font-extrabold text-[#ffb52c]'>
								{item.value}
							</span>
							<span className='text-[11px] sm:text-xs md:text-sm text-white/75 mt-1'>
								{item.label}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
