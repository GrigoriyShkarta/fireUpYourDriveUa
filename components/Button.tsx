export default function Button() {
	return (
		<div className='fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-40 pointer-events-none flex justify-center'>
			<a
				href='https://t.me/yana_vocalcoach'
				target='_blank'
				rel='noopener noreferrer'
				className='pointer-events-auto w-full max-w-[360px] sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#ffb52c] via-amber-400 to-orange-500 hover:brightness-110 active:scale-[0.98] transition rounded-full px-7 py-3.5 text-black text-sm sm:text-base font-extrabold tracking-wide shadow-[0_10px_35px_rgba(255,140,0,0.45)]'
			>
				<span>🔥</span>
				<span>ПРИДБАТИ</span>
			</a>
		</div>
	)
}
