// CustomRenderer.tsx
import ReactMarkdown, { Components } from 'react-markdown';
import { H2, H3 } from './Headings';

type RenderMarkdownProps = {
	content: string;
	className?: string;
};

export const Markdown = (props: RenderMarkdownProps) => {
	return (
		<ReactMarkdown
			className={`flex flex-col ${props.className}`}
			components={
				{
					h1: (props) => <H2>{props.children}</H2>,
					h2: (props) => <H2>{props.children}</H2>,
					h3: (props) => <H3>{props.children}</H3>,
					ul: (props) => (
						<ul className="list-disc list-dashed">
							{props.children}
						</ul>
					),
					// handle ** **
					strong: (props) => (
						<strong className="font-bold">{props.children}</strong>
					),
				} as Components
			}
		>
			{props.content}
		</ReactMarkdown>
	);
};

export const ResumeMarkdown = (props: RenderMarkdownProps) => {
	return (
		<ReactMarkdown
			className={`flex flex-col ${props.className}`}
			components={
				{
					h1: (props) => <H2>{props.children}</H2>,
					h2: (props) => <H2>{props.children}</H2>,
					h3: (props) => (
						<div>
							<div className="w-2 h-2 -ml-[3px] bg-gray-500 rounded-full fill-slate-100" />
							<div className="border-l-2 pl-6">
								<H3>{props.children}</H3>
							</div>
						</div>
					),
					p: (props) => (
						<p className="pr-5 border-l-2 pl-6">{props.children}</p>
					),
					ul: (props) => (
						<ul className="pl-10 list-disc border-l-2">
							{props.children}
						</ul>
					),
					li: (props) => <li className="pl-1">{props.children}</li>,
					strong: (props) => (
						<strong className="font-bold">{props.children}</strong>
					),
					hr: () => <hr className="mt-4 mb-4 border-gray-300" />,
				} as Components
			}
		>
			{props.content}
		</ReactMarkdown>
	);
};
