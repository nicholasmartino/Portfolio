import { H2 } from '../components/Headings';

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

						<p className="mt-4">
							Hello! I'm a software developer with 5+ years of
							experience in building and designing software
							applications. I'm proficient in software
							development, design patterns, problem solving and
							computational design. As a passionate advocate for
							technological innovation AEC, I am seeking to
							leverage my skills to drive digital transformation
							and enhance the efficiency of processes and
							solutions. I'm a quick learner and I'm always
							looking for new challenges and to expand my skill
							set.
						</p>
					</div>
				</div>
			</div>

			<div>
				<H2>Skills</H2> <p className="mt-4">I have experience with:</p>
				<ul className="list-disc ml-8 mt-2">
					<li>React</li>
					<li>Node.js</li>
					<li>Express</li>
					<li>PostgreSQL</li>
					<li>HTML</li>
					<li>CSS</li>
				</ul>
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
