'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import Image from 'next/image'

import one from '@/assets/1.jpg'
import two from '@/assets/2.jpg'
import three from '@/assets/3.jpg'
import four from '@/assets/4.jpg'
import five from '@/assets/5.jpg'
import six from '@/assets/6.jpg'
import seven from '@/assets/7.jpg'
import eight from '@/assets/8.jpg'
import nine from '@/assets/9.jpg'

const carouselImages = [one, two, three, four, five, six, seven, eight, nine]

export default function Carousel() {
	const [currentSlide, setCurrentSlide] = useState(0)
	const [isPaused, setIsPaused] = useState(false)
	const touchStartX = useRef<number | null>(null)
	const touchEndX = useRef<number | null>(null)

	const total = carouselImages.length

	const nextSlide = useCallback(() => {
		setCurrentSlide(prev => (prev === total - 1 ? 0 : prev + 1))
	}, [total])

	const prevSlide = useCallback(() => {
		setCurrentSlide(prev => (prev === 0 ? total - 1 : prev - 1))
	}, [total])

	useEffect(() => {
		if (isPaused) return
		const timer = setInterval(nextSlide, 5500)
		return () => clearInterval(timer)
	}, [isPaused, nextSlide])

	const handleTouchStart = (e: React.TouchEvent) => {
		touchStartX.current = e.targetTouches[0].clientX
		touchEndX.current = null
		setIsPaused(true)
	}

	const handleTouchMove = (e: React.TouchEvent) => {
		touchEndX.current = e.targetTouches[0].clientX
	}

	const handleTouchEnd = () => {
		if (touchStartX.current !== null && touchEndX.current !== null) {
			const diff = touchStartX.current - touchEndX.current
			if (diff > 45) nextSlide()
			else if (diff < -45) prevSlide()
		}
		touchStartX.current = null
		touchEndX.current = null
		setIsPaused(false)
	}

	const prevIndex = (currentSlide - 1 + total) % total
	const nextIndex = (currentSlide + 1) % total

	return (
		<section
			id='reviews'
			className='scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 w-full max-w-6xl mx-auto'
		>
			<div className='text-center max-w-2xl mx-auto mb-8 sm:mb-12'>
				<p className='text-xs sm:text-sm font-semibold uppercase tracking-widest text-orange-400 mb-2'>
					Досвід учасників
				</p>
				<h2 className='section-heading text-2xl sm:text-3xl md:text-4xl font-bold'>
					ВІДГУКИ
				</h2>
			</div>

			<div
				className='relative'
				onMouseEnter={() => setIsPaused(true)}
				onMouseLeave={() => setIsPaused(false)}
			>
				{/* Stage: 1 card on mobile, 3-card peek stage on md+ */}
				<div
					className='flex items-center justify-center gap-4 lg:gap-6'
					onTouchStart={handleTouchStart}
					onTouchMove={handleTouchMove}
					onTouchEnd={handleTouchEnd}
				>
					{/* Previous preview (desktop/tablet) */}
					<button
						type='button'
						onClick={prevSlide}
						aria-label='Попередній відгук'
						className='hidden md:block relative w-52 lg:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 opacity-45 hover:opacity-75 scale-95 transition-all duration-300 cursor-pointer shrink-0 bg-[#1a0d0d]'
					>
						<Image
							src={carouselImages[prevIndex]}
							alt={`Відгук ${prevIndex + 1}`}
							fill
							sizes='256px'
							className='object-contain p-1'
						/>
					</button>

					{/* Active review card */}
					<div className='relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#ffb52c]/55 bg-[#1a0d0d] shadow-[0_20px_60px_rgba(0,0,0,0.65)] shrink-0'>
						<Image
							src={carouselImages[currentSlide]}
							alt={`Відгук учасника ${currentSlide + 1}`}
							fill
							sizes='(max-width: 640px) 92vw, 420px'
							className='object-contain'
							priority
						/>
						<div className='absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-semibold text-white/90'>
							{currentSlide + 1} / {total}
						</div>
					</div>

					{/* Next preview (desktop/tablet) */}
					<button
						type='button'
						onClick={nextSlide}
						aria-label='Наступний відгук'
						className='hidden md:block relative w-52 lg:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 opacity-45 hover:opacity-75 scale-95 transition-all duration-300 cursor-pointer shrink-0 bg-[#1a0d0d]'
					>
						<Image
							src={carouselImages[nextIndex]}
							alt={`Відгук ${nextIndex + 1}`}
							fill
							sizes='256px'
							className='object-contain p-1'
						/>
					</button>
				</div>

				{/* Controls: prev/next + dots */}
				<div className='mt-6 flex items-center justify-center gap-4'>
					<button
						type='button'
						onClick={prevSlide}
						aria-label='Попередній слайд'
						className='w-10 h-10 rounded-full bg-white/10 hover:bg-[#ffb52c] text-white hover:text-black border border-white/15 flex items-center justify-center transition cursor-pointer'
					>
						<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.2} d='M15 19l-7-7 7-7' />
						</svg>
					</button>

					<div className='flex items-center gap-2'>
						{carouselImages.map((_, index) => (
							<button
								key={index}
								type='button'
								onClick={() => setCurrentSlide(index)}
								aria-label={`Перейти до відгуку ${index + 1}`}
								className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
									index === currentSlide
										? 'w-7 bg-[#ffb52c]'
										: 'w-2.5 bg-white/30 hover:bg-white/55'
								}`}
							/>
						))}
					</div>

					<button
						type='button'
						onClick={nextSlide}
						aria-label='Наступний слайд'
						className='w-10 h-10 rounded-full bg-white/10 hover:bg-[#ffb52c] text-white hover:text-black border border-white/15 flex items-center justify-center transition cursor-pointer'
					>
						<svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.2} d='M9 5l7 7-7 7' />
						</svg>
					</button>
				</div>
			</div>
		</section>
	)
}
