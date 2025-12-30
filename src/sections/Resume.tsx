import { Markdown, ResumeMarkdown } from '../components/Markdown';
import Experience from '../../content/Experience.md';
import Education from '../../content/Education.md';

export const Resume = () => {
	return (
		<div>
			<div className="md:flex">
				<Markdown className="md:w-1/3 mt-6" content={Education} />
				<ResumeMarkdown className="md:w-2/3" content={Experience} />
			</div>
		</div>
	);
};
