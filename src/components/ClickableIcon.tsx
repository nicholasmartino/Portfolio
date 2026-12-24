import { SvgIconProps } from '@mui/material';

type ClickableIconProps = {
	icon: (props: SvgIconProps) => JSX.Element;
	link: string;
	label: string;
};

export const ClickableIcon = (props: ClickableIconProps) => {
	const { icon, link, label } = props;

	return (
		<a
			href={link}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={label}
			className="text-gray-500 hover:text-gray-300"
		>
			{icon({ className: 'max-w-5 max-h-5' })}
		</a>
	);
};
