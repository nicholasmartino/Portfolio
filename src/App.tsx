import { useRef } from 'react';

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
			Name: 'Projects',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Projects />,
			Icon: <CodeIcon />,
		},
		{
			Name: 'Contact',
			SectionRef: useRef<HTMLElement | null>(null),
			Children: <Contact />,
			Icon: <RamenIcon />,
		},
	] as SectionProps[];

	return (
		<div className="w-full h-full text-gray-600 overflow-x-hidden">
			<SideMenu sections={sections} />
			<div className="pl-48 pr-36 bg-white">
				{sections.map((s) => (
					<Section {...s} key={s.Name} />
				))}
			</div>
		</div>
	);
};
