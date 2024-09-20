// CustomRenderer.tsx
import ReactMarkdown, { Components } from 'react-markdown';
import { H2 } from './Headings';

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
					h1: () => null,
					h2: (props) => <H2>{props.children}</H2>,
					h3: (props) => (
						<h3 className="text-lg font-bold mt-2 mb-2">
							{props.children}
						</h3>
					),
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
					h1: () => null,
					h2: () => null,
					h3: (props) => (
						<h3 className="text-lg w-1/3 text-right font-bold mt-2 mb-2 pr-5 ">
							{props.children}
						</h3>
					),
					p: (props) => (
						<p className="w-1/3 text-right pr-5">
							{props.children}
						</p>
					),
					ul: (props) => (
						<ul className="border-l-2 pr-12 pl-8 ml-96 -mt-20 list-disc mb-8">
							{props.children}
						</ul>
					),
					li: (props) => <li className="mb-1">{props.children}</li>,
					// handle ** **
					strong: (props) => (
						<strong className="font-bold">{props.children}</strong>
					),
					// divider
					hr: () => <hr className="mt-4 mb-4 border-gray-300" />,
				} as Components
			}
		>
			{props.content}
		</ReactMarkdown>
	);
};
