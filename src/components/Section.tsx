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
	const id = Name.length > 0 ? Name.toLowerCase() : 'home';

	return (
		<div className="mb-32 w-full justify-center flex">
			<section
				id={id}
				ref={SectionRef}
				aria-label={Name.length > 0 ? Name : 'Home'}
				className="min-h-screen w-[80vw] max-w-screen-2xl"
			>
				<h2 className="flex-col flex w-full text-gray-600 text-3xl font-bold pt-20">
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
				</h2>
				{Children}
			</section>
		</div>
	);
};
