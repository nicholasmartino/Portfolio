import React from 'react';

export interface SectionProps {
	Name: string;
	SectionRef: React.RefObject<HTMLElement>;
	Children?: React.ReactNode;
	Icon: React.ReactNode;
}

export const Section = (props: SectionProps) => {
	const { Name, SectionRef, Children } = props;
	return (
		<section ref={SectionRef} className="h-screen bg-white">
			<h1 className="text-center text-gray-600 text-3xl font-bold pt-6">
				{Name.toUpperCase()}
			</h1>
			{Children}
		</section>
	);
};
