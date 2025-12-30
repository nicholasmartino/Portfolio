import React, { MouseEventHandler, useEffect, useState } from 'react';
import { SectionProps } from './Section';

interface SideMenuProps {
	sections: SectionProps[];
}

export const SideMenu = (props: SideMenuProps) => {
	const { sections } = props;

	const scrollToSection = (refObject: React.RefObject<HTMLElement>) => {
		refObject.current?.scrollIntoView({ behavior: 'smooth' });
	};

	const [current, setCurrent] = useState(0);
	useEffect(() => {
		const sectionPositions = sections.map(
			(section) => section.SectionRef.current?.offsetTop
		);

		const handleScroll = () => {
			const scrollPosition = window.scrollY;
			const tolerance = 200;
			for (let i = 0; i < sectionPositions.length; i++) {
				if (sectionPositions[i]! < scrollPosition + tolerance) {
					setCurrent(i);
				}
			}
		};
		const options = { passive: true, capture: true };
		window.addEventListener('scroll', handleScroll, options);
		return () => window.removeEventListener('scroll', handleScroll);
	}, [sections]);

	return (
		<div className="fixed bottom-0 w-full md:w-auto justify-center flex flex-row md:left-2 md:flex-col z-10 md:pb-14 md:transform md:-translate-y-1/2 md:top-1/2">
			{sections.map((section, i) => (
				<Button
					key={i + section.Name}
					name={section.Name}
					icon={section.Icon}
					clickHandler={() => scrollToSection(section.SectionRef)}
					className={`${current == i ? 'border-cyan-500' : ''}`}
				/>
			))}
		</div>
	);
};

interface ButtonProps {
	name: string;
	icon: React.ReactNode;
	clickHandler: MouseEventHandler<HTMLButtonElement>;
	className?: string;
}

const Button = (props: ButtonProps) => {
	const { name, icon, clickHandler, className } = props;
	const [isHovered, setIsHovered] = React.useState(false);

	return (
		<div className="m-1">
			<button
				key={name}
				className={`
                bg-gray-100 text-gray-500 font-bold w-14 h-14 rounded-full 
                hover:border-none hover:items-start flex hover:bg-gray-200 hover:w-full ${isHovered ? 'hovered' : ''}
                focus:outline-none ${className}
            `}
				onClick={clickHandler}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
			>
				<div className="-ml-1 mt-1 fill-gray-500 stroke-0">{icon}</div>
				<div className="mt-[6px] text-center w-full">
					{isHovered && <span>{name}</span>}
				</div>
			</button>
		</div>
	);
};
