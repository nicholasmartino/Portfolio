import { SvgIconProps } from '@mui/material';

type ClickableIconProps = {
	icon: (props: SvgIconProps) => JSX.Element;
	onClick?: () => void;
};

export const ClickableIcon = (props: ClickableIconProps) => {
	const { icon, onClick } = props;

	return (
		<div
			className="text-gray-500 hover:text-gray-300 hover:cursor-pointer"
			onClick={onClick}
		>
			{icon({ className: 'max-w-5 max-h-5' })}
		</div>
	);
};
