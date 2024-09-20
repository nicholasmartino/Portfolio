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
			<H2>Software Engineer</H2>
			<div className="flex flex-row">
				<div>
					<img></img>
				</div>
				<div>
					<div className="flex flex-row">
						<Highlight title="City:" description="Vancouver, BC" />
						<Highlight
							title="E-mail:"
							description="nicholas.martino@hotmail.com"
						/>
					</div>
					<Markdown content={about} />
				</div>
			</div>

			<div className="flex flex-row gap-4">
				<Markdown content={softSkills} />
				<Markdown content={technicalSkills} className="pr-8" />
				<Markdown content={toolKit} className="mt-5 border-l-2 pl-12" />
			</div>
		</div>
	);
};

type HighlightProps = {
	title: string;
	description: string;
};

const Highlight = (props: HighlightProps) => {
	const { title, description } = props;

	return (
		<div className="mr-4 flex-row flex mb-4">
			<ArrowForwardIcon className="text-cyan-500 p-1" />
			<p className="font-bold pr-2">{title}</p>
			<p>{description}</p>
		</div>
	);
};
