import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Stats } from '@react-three/drei';
import { SideMenu } from './components/SideMenu';
import { useRef } from 'react';
import { Section, SectionProps } from './components/Section';

export const App = () => {
	const sections = [
		{
			Name: 'Section 1',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightblue',
		},
		{
			Name: 'Section 2',
			SectionRef: useRef<HTMLElement | null>(null),
			Color: 'lightgreen',
		},
	] as SectionProps[];

	return (
		<div className="w-full h-full bg-gray-100">
			<div className="flex flex-row w-full h-full">
				<SideMenu sections={sections} />

				<h1 className="w-4/12 pb-44 text-center items-center font-bold flex text-6xl text-gray-700">
					Nicholas Martino
				</h1>

				<div className="w-7/12">
					<Canvas shadows>
						<Scene />
						<axesHelper />
						<Stats />
					</Canvas>
				</div>
			</div>

			<div>
				{sections.map((s) => (
					<Section {...s} />
				))}
			</div>
		</div>
	);
};
