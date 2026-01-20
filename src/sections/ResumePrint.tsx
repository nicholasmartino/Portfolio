import ReactMarkdown, { Components } from 'react-markdown';
import Experience from '../../content/Experience.md';
import Education from '../../content/Education.md';
import TechnicalSkills from '../../content/TechnicalSkills.md';
import SoftSkills from '../../content/SoftSkills.md';
import ToolKit from '../../content/ToolKit.md';
import About from '../../content/About.md';
import '../styles/resume-print.css';

const PrintMarkdown = ({
	content,
	className,
}: {
	content: string;
	className?: string;
}) => {
	return (
		<ReactMarkdown
			className={className}
			components={
				{
					h1: () => null,
					h2: ({ children }) => (
						<h2 className="print-section-title">{children}</h2>
					),
					h3: ({ children }) => (
						<h3 className="print-h3">{children}</h3>
					),
					p: ({ children }) => <p className="print-p">{children}</p>,
					ul: ({ children }) => (
						<ul className="print-ul">{children}</ul>
					),
					li: ({ children }) => (
						<li className="print-li">{children}</li>
					),
					strong: ({ children }) => (
						<strong className="print-strong">{children}</strong>
					),
					a: ({ children, href }) => (
						<a
							href={href}
							className="print-link"
							target="_blank"
							rel="noopener noreferrer"
						>
							{children}
						</a>
					),
					em: ({ children }) => (
						<em className="print-em">{children}</em>
					),
				} as Components
			}
		>
			{content}
		</ReactMarkdown>
	);
};

const SkillsMarkdown = ({ content }: { content: string }) => {
	return (
		<ReactMarkdown
			components={
				{
					h1: ({ children }) => (
						<h2 className="print-section-title">{children}</h2>
					),
					h3: ({ children }) => (
						<h3 className="print-skills-title">{children}</h3>
					),
					p: ({ children }) => (
						<p className="print-skills-p">{children}</p>
					),
					ul: ({ children }) => (
						<ul className="print-skills-ul">{children}</ul>
					),
					li: ({ children }) => (
						<li className="print-skills-li">{children}</li>
					),
					strong: ({ children }) => (
						<strong className="print-strong">{children}</strong>
					),
				} as Components
			}
		>
			{content}
		</ReactMarkdown>
	);
};

const EducationMarkdown = ({ content }: { content: string }) => {
	return (
		<ReactMarkdown
			components={
				{
					h1: () => null,
					h2: ({ children }) => (
						<h2 className="print-section-title">{children}</h2>
					),
					h3: ({ children }) => (
						<h3 className="print-edu-title">{children}</h3>
					),
					p: ({ children }) => (
						<p className="print-edu-p">{children}</p>
					),
					strong: ({ children }) => (
						<strong className="print-strong">{children}</strong>
					),
					em: ({ children }) => (
						<em className="print-edu-em">{children}</em>
					),
					a: ({ children, href }) => (
						<a
							href={href}
							className="print-link"
							target="_blank"
							rel="noopener noreferrer"
						>
							{children}
						</a>
					),
				} as Components
			}
		>
			{content}
		</ReactMarkdown>
	);
};

// Extract about text (skip the # ABOUT header)
const getAboutText = (content: string) => {
	const lines = content.split('\n').filter((line) => !line.startsWith('#'));
	return lines.join(' ').trim();
};

export const ResumePrint = () => {
	return (
		<div className="print-container">
			{/* Header */}
			<header className="print-header">
				<h1 className="print-name">NICHOLAS MARTINO</h1>
				<p className="print-title">Software Developer</p>
				<p className="print-contact">
					nicholas.martino@hotmail.com | +1 (236) 788 4287 |{' '}
					<a
						href="https://www.linkedin.com/in/nicmartino/"
						target="_blank"
						rel="noopener noreferrer"
					>
						LinkedIn
					</a>{' '}
					|{' '}
					<a
						href="https://github.com/nicholasmartino/"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub
					</a>{' '}
					|{' '}
					<a
						href="https://nicholasmartino.com"
						target="_blank"
						rel="noopener noreferrer"
					>
						Portfolio
					</a>
				</p>
			</header>

			{/* About summary */}
			<section className="print-summary">
				<p>{getAboutText(About)}</p>
			</section>

			{/* Two-column layout */}
			<div className="print-columns">
				{/* Left sidebar */}
				<aside className="print-sidebar">
					<SkillsMarkdown content={TechnicalSkills} />
					<SkillsMarkdown content={SoftSkills} />
					<SkillsMarkdown content={ToolKit} />
					<EducationMarkdown content={Education} />
				</aside>

				{/* Right main content */}
				<main className="print-main">
					<PrintMarkdown content={Experience} />
				</main>
			</div>
		</div>
	);
};
