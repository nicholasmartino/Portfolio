import { H2 } from '../components/Headings';
import about from '../../content/About.md';
import skills from '../../content/Skills.md';
import { Markdown } from '../components/Markdown';

export const About = () => {
	return (
		<div>
			<div>
				<H2>Software Engineer</H2>
				<div className="flex flex-row">
					<div>
						<img></img>
					</div>
					<div>
						<div className="flex flex-row">
							<Highlight
								title="City:"
								description="Vancouver, BC"
							/>
							<Highlight
								title="E-mail:"
								description="nicholas.martino@hotmail.com"
							/>
						</div>
						<Markdown content={about} />
					</div>
				</div>
			</div>

			<div>
				<Markdown content={skills} />
				<p className="mt-4">
					I'm always looking for new opportunities to learn and grow
					as a software engineer. If you have any questions or would
					like to get in touch, feel free to reach out to me!
				</p>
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
		<div className="mr-4 flex-row flex">
			<p className="font-bold pr-2">{title}</p>
			<p>{description}</p>
		</div>
	);
};
