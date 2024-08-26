import React, { MouseEventHandler } from 'react';
import { SectionProps } from './Section';

interface SideMenuProps {
	sections: SectionProps[];
}

export const SideMenu = (props: SideMenuProps) => {
	const { sections } = props;

	const scrollToSection = (refObject: React.RefObject<HTMLElement>) => {
		refObject.current?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<div className="fixed left-0 transform -translate-y-1/2 top-1/2 flex flex-col pb-32">
			{sections.map((section) => (
				<Button
					name={section.Name}
					icon={section.Icon}
					clickHandler={() => scrollToSection(section.SectionRef)}
				/>
			))}
		</div>
	);
};

interface ButtonProps {
	name: string;
	icon: React.ReactNode;
	clickHandler: MouseEventHandler<HTMLButtonElement>;
}

const Button = (props: ButtonProps) => {
	const { name, icon, clickHandler } = props;
	const [isHovered, setIsHovered] = React.useState(false);

	return (
		<button
			key={name}
			className={`
                bg-gray-100 border-none text-gray-500 m-1 font-bold w-12 h-12 py-2 px-4 rounded-full 
                hover:border-none hover:bg-gray-200 hover:w-full ${isHovered ? 'hovered' : ''}
                focus:outline-none
            `}
			onClick={clickHandler}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{icon}
			{isHovered && <span>{name}</span>}
		</button>
	);
};
