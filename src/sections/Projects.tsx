type Project = {
	Title: string;
	Date: Date;
	Description: string;
	Image: string;
	Stack: Stack[];
	Link: string;
};

enum Stack {
	React,
	Next,
	Typescript,
	Redux,
	Express,
	Node,
	MongoDB,
	Postgres,
	VueJs,
	Mapbox,
	Python,
	Plotly,
}

export const Projects = () => {
	const projects: Project[] = [
		{
			Title: 'Property Feasibility Estimator',
			Date: new Date(2022, 1),
			Description:
				'Freelance project for a property feasibility calculator. The app allows users to input property details and get an estimate of the property value. The app uses Mapbox to display the property location.',
			Image: '../../assets/png/feasibility-estimator.png',
			Stack: [Stack.VueJs, Stack.MongoDB, Stack.Mapbox],
			Link: '',
		},
		{
			Title: 'Typological Design Generator',
			Date: new Date(2021, 11),
			Description:
				'This personal project is an urban development generator. It uses a typological approach to generate urban designs configurations across multiple scales based on parameters of 10 development types: Single-Unit Detached, Bungalow Court, Duplexes, Townhouse, Live/Work, Mini Mid-Rise, Courtyard, Podium Tower, Cascading Tower and Detached Tower. An integrated model estimates a rough (yet customizable) feasibility study. The frontend was developed using [Dash-Deck](https://community.plotly.com/t/initial-release-of-dash-deck-a-library-for-rendering-webgl-3d-maps-with-pydeck-and-deck-gl-in-dash/44528/14) and the whole project is written in Python.',
			Image: '',
			Stack: [Stack.Python, Stack.Plotly],
			Link: '',
		},
		{
			Title: 'Project 3',
			Description: 'Description 3',
			Image: '',
			Link: '',
			Stack: [],
			Date: new Date(),
		},
	];

	return (
		<div className="grid grid-cols-3 gap-4 mt-10">
			{projects.map((project: Project) => (
				<div
					key={project.Title}
					className="bg-gray-200 rounded-xl h-full relative group"
				>
					<img
						src={project.Image}
						alt={project.Title}
						className={`h-full w-full object-cover rounded-xl`}
					/>

					<div className="absolute top-0 z-10 w-full h-full items-center flex flex-col justify-center rounded-xl hover:bg-gray-500 group-hover:bg-opacity-50 text-white transition-colors ease-in-out hover:cursor-pointer">
						<h1 className="group-hover:opacity-100 opacity-0 text-lg font-bold transition-opacity ease-in-out">
							{project.Title}
						</h1>
						<p className="flex items-start group-hover:opacity-100 opacity-0 transition-opacity ease-in-out">
							{project.Date.toLocaleString('default', {
								month: 'long',
							})}
							, {project.Date.getFullYear()}
						</p>
					</div>
				</div>
			))}
		</div>
	);
};
