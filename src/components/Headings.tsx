export const H2 = (props: { children: React.ReactNode }) => {
	return (
		<h2 className="text-2xl font-bold text-gray-600 mt-6 pb-2">
			{props.children}
		</h2>
	);
};
