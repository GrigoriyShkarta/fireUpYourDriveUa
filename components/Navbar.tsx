'use client'

import { useState, useEffect } from 'react'

const navLinks = [
	{ href: '#examples', label: 'Приклади' },
	{ href: '#for-whom', label: 'Для кого' },
	{ href: '#program', label: 'Програма' },
	{ href: '#reviews', label: 'Відгуки' },
	{ href: '#author', label: 'Автор' },
	{ href: '#price', label: 'Ціна' },
	{ href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false)
	const [scrolled, setScrolled] = useState(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24)
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	return (
		<header
			className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
				scrolled || menuOpen
					? 'bg-[#120808]/92 backdrop-blur-md border-b border-amber-500/15 shadow-lg shadow-black/40'
					: 'bg-gradient-to-b from-black/75 to-transparent'
			}`}
		>
			<div className='max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4'>
				<a
					href='#'
					className='flex items-center gap-2 shrink-0 group'
					onClick={() => setMenuOpen(false)}
				>
					<span className='w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300 shadow-[0_0_10px_#ffb52c]' />
					<span className='font-bold text-sm sm:text-base tracking-wide text-white group-hover:text-[#ffb52c] transition-colors'>
						FIRE UP YOUR DRIVE
					</span>
				</a>

				{/* Desktop navigation */}
				<nav className='hidden lg:flex items-center gap-6 text-sm font-medium text-white/80'>
					{navLinks.map(link => (
						<a
							key={link.href}
							href={link.href}
							className='hover:text-[#ffb52c] transition-colors'
						>
							{link.label}
						</a>
					))}
				</nav>

				<div className='flex items-center gap-3'>
					<a
						href='#price'
						className='hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-black bg-gradient-to-r from-[#ffb52c] to-orange-500 hover:brightness-110 transition shadow-md shadow-orange-500/20'
					>
						Приєднатися
					</a>

					{/* Mobile hamburger */}
					<button
						type='button'
						onClick={() => setMenuOpen(prev => !prev)}
						aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
						aria-expanded={menuOpen}
						className='lg:hidden p-2 rounded-lg text-white/90 hover:text-[#ffb52c] hover:bg-white/10 transition cursor-pointer'
					>
						{menuOpen ? (
							<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
								<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
							</svg>
						) : (
							<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
								<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
							</svg>
						)}
					</button>
				</div>
			</div>

			{/* Mobile drawer */}
			<div
				className={`lg:hidden grid transition-all duration-300 ease-in-out ${
					menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
				}`}
			>
				<div className='overflow-hidden'>
					<nav className='px-4 pb-5 pt-2 flex flex-col gap-1 border-t border-white/10'>
						{navLinks.map(link => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setMenuOpen(false)}
								className='py-2.5 px-3 rounded-lg text-base font-medium text-white/90 hover:text-[#ffb52c] hover:bg-white/5 transition'
							>
								{link.label}
							</a>
						))}
						<a
							href='#price'
							onClick={() => setMenuOpen(false)}
							className='mt-2 py-3 px-4 rounded-xl text-center font-bold text-black bg-gradient-to-r from-[#ffb52c] to-orange-500'
						>
							Обрати тариф
						</a>
					</nav>
				</div>
			</div>
		</header>
	)
}
