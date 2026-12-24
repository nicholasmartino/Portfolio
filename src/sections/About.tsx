import { H2 } from '../components/Headings';
import about from '../../content/About.md';
import softSkills from '../../content/SoftSkills.md';
import technicalSkills from '../../content/TechnicalSkills.md';
import toolKit from '../../content/ToolKit.md';
import { Markdown } from '../components/Markdown';
import { ArrowForwardIcon } from '../../assets/svg/ArrowForwardIcon';

export const About = () => {
	return (
		<div>
			<H2>SENIOR SOFTWARE DEVELOPER</H2>
			<div className="flex flex-row">
				<div>
					<div className="md:flex">
						<Highlight title="City:" description="Vancouver, BC" />
						<Highlight
							title="E-mail:"
							description="nicholas.martino@hotmail.com"
							href="mailto:nicholas.martino@hotmail.com"
						/>
					</div>
					<Markdown content={about} />
				</div>
			</div>

			<div className="md:flex gap-6">
				<Markdown content={softSkills} />
				<Markdown content={technicalSkills} className="pr-6" />
				<Markdown content={toolKit} className="mt-12 md:pl-6" />
			</div>
		</div>
	);
};

type HighlightProps = {
	title: string;
	description: string;
	href?: string;
};

const Highlight = (props: HighlightProps) => {
	const { title, description, href } = props;

	return (
		<div className="mr-4 flex-row flex mb-4">
			<ArrowForwardIcon className="text-cyan-500 p-1" />
			<p className="font-bold pr-2">{title}</p>
			{href ? <a href={href}>{description}</a> : <p>{description}</p>}
		</div>
	);
};
