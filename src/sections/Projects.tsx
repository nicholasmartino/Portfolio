export const Projects = () => {
	const projects = [
		{
			Name: 'Project 1',
			Description: 'Description 1',
			Link: '',
		},
		{
			Name: 'Project 2',
			Description: 'Description 2',
			Link: '',
		},
		{
			Name: 'Project 3',
			Description: 'Description 3',
			Link: '',
		},
		{
			Name: 'Project 4',
			Description: 'Description 4',
			Link: '',
		},
		{
			Name: 'Project 5',
			Description: 'Description 5',
			Link: '',
		},
	];

	return (
		<div className="grid grid-cols-3 gap-4 mt-10 mr-36">
			{projects.map((project) => (
				<div key={project.Name} className="bg-gray-200 p-4 rounded-xl">
					<h1 className="text-lg font-bold">{project.Name}</h1>
					<p>{project.Description}</p>
				</div>
			))}
		</div>
	);
};
