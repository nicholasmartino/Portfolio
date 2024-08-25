export interface SectionProps {
	Name: string;
	SectionRef: React.RefObject<HTMLElement>;
	Color: string;
}

export const Section = (props: SectionProps) => {
	const { Name, SectionRef, Color } = props;
	return (
		<section
			ref={SectionRef}
			style={{ height: '100vh', backgroundColor: Color }}
		>
			<h2>{Name}</h2>
		</section>
	);
};
