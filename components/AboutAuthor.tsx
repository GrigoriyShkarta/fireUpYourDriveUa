import Image from 'next/image'
import author from '@/assets/author.png'

const stats = [
	{ value: '15+', label: 'років у музиці' },
	{ value: '8+', label: 'років у вокалі' },
	{ value: '1000+', label: 'проведених уроків' },
	{ value: '100+', label: 'учасників марафонів' },
]

export default function AboutAuthor() {
	return (
		<section
			id='author'
			className='scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 w-full max-w-5xl mx-auto'
		>
			<div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
				<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
					Знайомство
				</p>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
					Про автора марафону
				</h2>
			</div>

			<div className='rounded-3xl bg-[#1a0d0d] border border-white/10 p-6 sm:p-8 md:p-10 grid lg:grid-cols-[420px_1fr] gap-8 lg:gap-10 items-center'>
				<div className='flex flex-col gap-4'>
					<div className='relative aspect-[3/2] w-full'>
						<Image
							src={author}
							alt='Яна — YS Vocal Coach'
							fill
							sizes='(max-width: 1024px) 100vw, 420px'
							className='object-contain object-center'
						/>
					</div>

					<div className='grid grid-cols-2 gap-3'>
						{stats.map(stat => (
							<div
								key={stat.label}
								className='rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3 text-center'
							>
								<div className='text-lg sm:text-xl font-extrabold text-[#ffb52c]'>
									{stat.value}
								</div>
								<div className='text-xs text-white/70 mt-0.5'>{stat.label}</div>
							</div>
						))}
					</div>
				</div>

				<div className='flex flex-col gap-4 sm:gap-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed'>
					<p>
						<span className='text-white font-semibold'>Привіт! Я Яна</span> —
						викладач сучасного, рок- та екстремального вокалу, співачка,
						музикант та автор пісень. Маю понад 15 років досвіду в музиці та 8
						років у вокалі. Я автор навчальних продуктів для вокалістів і
						викладачів вокалу, а також веду вокальний блог, де ділюся корисними
						порадами та прийомами.
					</p>
					<p>
						За свою кар’єру я провела тисячі уроків вокалу, організувала
						вокальні марафони, в яких брали участь сотні учасників, провела
						десятки майстер-класів з екстремальних прийомів для вокалістів і
						тренерів, випустила власну збірку вокальних вправ у стилі рок під
						назвою{' '}
						<span className='text-[#ffb52c] font-semibold'>«ROCK ETUDES»</span>.
					</p>
					<p className='p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-white/95'>
						Моя мета — допомогти вокалістам та викладачам освоїти складні
						техніки вокалу та розвинути їхні навички на найвищому рівні.
					</p>
				</div>
			</div>
		</section>
	)
}
