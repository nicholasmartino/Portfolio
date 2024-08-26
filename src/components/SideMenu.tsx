import { SectionProps } from './Section';

interface SideMenuProps {
	sections: SectionProps[];
}

export const SideMenu = (props: SideMenuProps) => {
	const { sections } = props;

	const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
		ref.current?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<div className="fixed left-0 transform -translate-y-1/2 top-1/2 flex flex-col pb-32">
			{sections.map((section) => (
				<button
					key={section.Name}
					className="m-1 rounded-full"
					onClick={() => scrollToSection(section.SectionRef)}
				>
					{section.Icon && <section.Icon />}
					{section.Name}
				</button>
			))}
		</div>
	);
};
