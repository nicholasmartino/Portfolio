import { SideMenu } from './components/SideMenu';
import { useRef } from 'react';
import { Section, SectionProps } from './components/Section';
import { Home } from './sections/Home';
import { HomeIcon } from '../assets/svg/HomeIcon';
import { Projects } from './sections/Projects';
import { Resume } from './sections/Resume';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { RamenIcon } from '../assets/svg/RamenIcon';
import { FingerprintIcon } from '../assets/svg/FingerprintIcon';
import { AnchorIcon } from '../assets/svg/AnchorIcon';
import { CodeIcon } from '../assets/svg/CodeIcon';

export const App = () => {
	const sections = [
		{
			Name: 'Home',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'white',
			Children: <Home />,
			Icon: <HomeIcon />,
		},
		{
			Name: 'About',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
			Children: <About />,
			Icon: <FingerprintIcon />,
		},
		{
			Name: 'Resume',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
			Children: <Resume />,
			Icon: <AnchorIcon />,
		},
		{
			Name: 'Projects',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightblue',
			Children: <Projects />,
			Icon: <CodeIcon />,
		},
		{
			Name: 'Contact',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
			Children: <Contact />,
			Icon: <RamenIcon />,
		},
	] as SectionProps[];

	return (
		<div className="w-full h-full bg-gray-100">
			<SideMenu sections={sections} />
			<div>
				{sections.map((s) => (
					<Section {...s} key={s.Name} />
				))}
			</div>
		</div>
	);
};
