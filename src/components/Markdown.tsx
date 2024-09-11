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
				} as Components
			}
		>
			{props.content}
		</ReactMarkdown>
	);
};
