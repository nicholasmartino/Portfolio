import React from 'react';

export interface SectionProps {
	Name: string;
	SectionRef: React.RefObject<HTMLElement>;
	Children: React.ReactNode;
	Icon: React.ReactNode;
}

export const Section = (props: SectionProps) => {
	const { Name, SectionRef, Children } = props;
	const name = Name.toUpperCase();

	const [inView, setInView] = React.useState(false);

	React.useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setInView(true);
				} else {
					setInView(false);
				}
			},
			{
				threshold: 0.1, // Trigger when 10% of the section is in view
			}
		);

		const currentRef = SectionRef.current;
		if (currentRef) {
			observer.observe(currentRef);
		}

		return () => {
			if (currentRef) {
				observer.unobserve(currentRef);
			}
		};
	}, [SectionRef]);

	return (
		<div className="mb-32 w-full justify-center flex">
			<section
				ref={SectionRef}
				className={`min-h-screen w-[80vw] max-w-screen-2xl transition-opacity duration-1000 ease-in-out ${
					inView ? 'opacity-100' : 'opacity-0'
				}`}
			>
				<h1 className="flex-col flex w-full text-gray-600 text-3xl font-bold pt-20">
					{name.length > 0 && (
						<div>
							{name}
							<div className="flex flex-row">
								<div className="-mb-[2px] w-12 border-b-4"></div>
								<div className="w-16 border-b" />
								<div className="w-16 border-b" />
							</div>
						</div>
					)}
				</h1>
				{Children}
			</section>
		</div>
	);
};
