import React, { useEffect, useState } from 'react';
import { SectionProps } from './Section';

interface SideMenuProps {
	sections: SectionProps[];
}

export const SideMenu = (props: SideMenuProps) => {
	const { sections } = props;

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
		<nav
			aria-label="Section navigation"
			className="fixed bottom-0 w-full md:w-auto justify-center flex flex-row md:left-2 md:flex-col z-10 md:pb-14 md:transform md:-translate-y-1/2 md:top-1/2"
		>
			{sections.map((section, i) => (
				<NavButton
					key={i + section.Name}
					name={section.Name}
					href={`#${section.Name.length > 0 ? section.Name.toLowerCase() : 'home'}`}
					icon={section.Icon}
					className={`${current == i ? 'border-cyan-500' : ''}`}
				/>
			))}
		</nav>
	);
};

interface ButtonProps {
	name: string;
	href: string;
	icon: React.ReactNode;
	className?: string;
}

const NavButton = (props: ButtonProps) => {
	const { name, href, icon, className } = props;
	const [isHovered, setIsHovered] = React.useState(false);
	const label = name.length > 0 ? name : 'Home';

	return (
		<div className="m-1">
			<a
				href={href}
				aria-label={label}
				title={label}
				className={`
                bg-gray-100 text-gray-500 font-bold w-14 h-14 rounded-full 
                px-[1.2em] py-[0.6em] border border-transparent cursor-pointer
                hover:border-none hover:items-start flex hover:bg-gray-200 hover:text-gray-500 hover:w-full ${isHovered ? 'hovered' : ''}
                focus:outline-none ${className}
            `}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
				onFocus={() => setIsHovered(true)}
				onBlur={() => setIsHovered(false)}
			>
				<div className="-ml-1 mt-1 fill-gray-500 stroke-0">
					{icon}
				</div>
				<div className="mt-[6px] text-center w-full">
					{isHovered && <span>{name}</span>}
				</div>
			</a>
		</div>
	);
};
