export const H2 = (props: { children: React.ReactNode }) => {
	return (
		<h2 className="text-2xl font-bold text-gray-600 pt-8 pb-2">
			{props.children}
		</h2>
	);
};

export const H3 = (props: { children: React.ReactNode }) => {
	return <h3 className="text-lg font-bold pt-4 pb-1">{props.children}</h3>;
};
