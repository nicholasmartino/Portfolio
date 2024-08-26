import { SideMenu } from './components/SideMenu';
import { useRef } from 'react';
import { Section, SectionProps } from './components/Section';
import { Home } from './sections/Home';
import { HomeIcon } from '../assets/svg/HomeIcon';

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
			Name: 'Projects',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightblue',
		},
		{
			Name: 'About',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
		},
		{
			Name: 'Resume',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
		},
		{
			Name: 'Contact',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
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
