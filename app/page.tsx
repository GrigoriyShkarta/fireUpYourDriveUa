import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import ExamplesSection from '@/components/ExamplesSection'
import ForWhomSection from '@/components/ForWhomSection'
import WhatIncludedSection from '@/components/WhatIncludedSection'
import PathSection from '@/components/PathSection'
import Overview from '@/components/Overview'
import StudentCase from '@/components/StudenCase'
import Carousel from '@/components/Carousel'
import AboutAuthor from '@/components/AboutAuthor'
import Price from '@/components/Price'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Button from '@/components/Button'

export default function Home() {
	return (
		<>
			<Navbar />
			<main className='flex flex-col items-center w-full overflow-x-hidden'>
				<HeroSection />
				<ExamplesSection />
				<ForWhomSection />
				<WhatIncludedSection />
				<PathSection />
				<Overview />
				<StudentCase />
				<Carousel />
				<AboutAuthor />
				<Price />
				<FAQ />
			</main>
			<Footer />
			<Button />
		</>
	)
}
