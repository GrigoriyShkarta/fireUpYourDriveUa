import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
	title: 'Fire Up Your Drive — Вокальний Марафон',
	description:
		'Освой драйв — потужну екстрим-техніку вокалу, яка зробить твій голос роковим, хрипким і впевненим!',
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#120808',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='uk' className='scroll-smooth'>
			<body className='antialiased bg-[#120808] text-white selection:bg-[#ffb52c] selection:text-black'>
				{children}
			</body>
		</html>
	)
}
