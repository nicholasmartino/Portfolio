import { useEffect, useRef, useState } from 'react';
import { SideMenu } from './components/SideMenu';
import { Section, SectionProps } from './components/Section';

import { Home } from './sections/Home';
import { Projects } from './sections/Projects';
import { Resume } from './sections/Resume';
import { About } from './sections/About';
import { Contact } from './sections/Contact';

import { HomeIcon } from '../assets/svg/HomeIcon';
import { RamenIcon } from '../assets/svg/RamenIcon';
import { FingerprintIcon } from '../assets/svg/FingerprintIcon';
import { AnchorIcon } from '../assets/svg/AnchorIcon';
import { CodeIcon } from '../assets/svg/CodeIcon';

export const App = () => {
	const sections = [
		{
			Name: '',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Home />,
			Icon: <HomeIcon />,
		},
		{
			Name: 'Projects',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Projects />,
			Icon: <CodeIcon />,
		},
		{
			Name: 'About',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <About />,
			Icon: <FingerprintIcon />,
		},
		{
			Name: 'Resume',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Resume />,
			Icon: <AnchorIcon />,
		},
		{
			Name: 'Contact',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Contact />,
			Icon: <RamenIcon />,
		},
	] as SectionProps[];

	const [currentSection, setCurrentSection] = useState(0);
	const sectionPositions = sections.map(
		(section) => section.SectionRef.current?.offsetTop
	);

	useEffect(() => {
		const handleScroll = () => {
			const scrollPosition = window.scrollY;
			console.log('scrollPosition', scrollPosition);

			for (let i = 0; i < sectionPositions.length; i++) {
				if (
					sectionPositions[i]! <= scrollPosition &&
					sectionPositions[i + 1]! > scrollPosition
				) {
					console.log(
						'setting current section to ',
						sectionPositions[i]
					);
					setCurrentSection(i);
				}
			}
		};

		window.addEventListener('scroll', handleScroll, true);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<div className="w-full h-full text-gray-600 overflow-x-hidden">
			<SideMenu sections={sections} current={currentSection} />
			<div className="pl-48 pr-36 bg-white">
				{sections.map((s) => (
					<Section {...s} key={s.Name} />
				))}
			</div>
		</div>
	);
};
