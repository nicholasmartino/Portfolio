// CustomRenderer.tsx
import ReactMarkdown, { Components } from 'react-markdown';

type RenderMarkdownProps = {
	content: string;
};

export const Markdown = (props: RenderMarkdownProps) => {
	return (
		<ReactMarkdown
			components={
				{
					h1: () => null,
					// h2: (props) => <Heading level={2} {...props} />,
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
