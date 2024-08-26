import { SvgIconProps } from '@mui/material';
import React from 'react';

export interface SectionProps {
	Name: string;
	SectionRef: React.RefObject<HTMLElement>;
	Color: string;
	Children?: React.ReactNode;
	Icon: (props: SvgIconProps) => JSX.Element;
}

export const Section = (props: SectionProps) => {
	const { Name, SectionRef, Color, Children } = props;
	return (
		<section
			ref={SectionRef}
			style={{ height: '100vh', backgroundColor: Color }}
		>
			<h2>{Name}</h2>
			{Children}
		</section>
	);
};
