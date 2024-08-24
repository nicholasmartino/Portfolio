interface SideMenuProps {
	className?: string;
}

export const SideMenu = (props: SideMenuProps) => {
	const { className } = props;
	return <div className={className}></div>;
};
