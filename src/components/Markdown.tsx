// CustomRenderer.tsx
import ReactMarkdown, { Components } from 'react-markdown';
import { H2 } from './Headings';

type RenderMarkdownProps = {
	content: string;
};

export const Markdown = (props: RenderMarkdownProps) => {
	return (
		<ReactMarkdown
			components={
				{
					h1: () => null,
					h2: (props) => <H2>{props.children}</H2>,
					// h3: (props) => <Heading level={3} {...props} />,
					// a: (props) => <Link {...props} />,
					// ul: (props) => <List ordered={false} {...props} />,
					// ol: (props) => <List ordered={true} {...props} />,
				} as Components
			}
		>
			{props.content}
		</ReactMarkdown>
	);
};
