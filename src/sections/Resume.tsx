import { ResumeMarkdown } from '../components/Markdown';
import resume from '../../content/Experience.md';

export const Resume = () => {
	return <ResumeMarkdown className="mt-4" content={resume} />;
};
