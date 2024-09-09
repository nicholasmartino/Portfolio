import { SvgIconProps } from '@mui/material';

type ClickableIconProps = {
	icon: (props: SvgIconProps) => JSX.Element;
	link: string;
};

export const ClickableIcon = (props: ClickableIconProps) => {
	const { icon, link } = props;

	return (
		<div
			className="text-gray-500 hover:text-gray-300 hover:cursor-pointer"
			onClick={() => window.open(link, '_blank')}
		>
			{icon({ className: 'max-w-5 max-h-5' })}
		</div>
	);
};
