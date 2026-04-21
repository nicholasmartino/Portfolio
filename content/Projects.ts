export type Project = {
	Title: string;
	Subtitle: string;
	Date: [Date, Date];
	Summary: string;
	Description: string;
	Stack: Stack[];
	Image: string;
	Video?: string;
	Link?: string;
	GitHub?: string;
};

export enum Stack {
	CSharp,
	React,
	Next,
	Typescript,
	Redux,
	Express,
	Node,
	MongoDB,
	Postgres,
	VueJS,
	Mapbox,
	Python,
	Plotly,
	ThreeJS,
	R,
	Supabase,
	ArcGIS,
	QGIS,
}

export const stackLabel = (stack: Stack): string => {
	const labels: Record<Stack, string> = {
		[Stack.CSharp]: 'C#',
		[Stack.React]: 'React',
		[Stack.Next]: 'Next.js',
		[Stack.Typescript]: 'TypeScript',
		[Stack.Redux]: 'Redux',
		[Stack.Express]: 'Express',
		[Stack.Node]: 'Node.js',
		[Stack.MongoDB]: 'MongoDB',
		[Stack.Postgres]: 'PostgreSQL',
		[Stack.VueJS]: 'Vue.js',
		[Stack.Mapbox]: 'Mapbox',
		[Stack.Python]: 'Python',
		[Stack.Plotly]: 'Plotly',
		[Stack.ThreeJS]: 'Three.js',
		[Stack.R]: 'R',
		[Stack.Supabase]: 'Supabase',
		[Stack.ArcGIS]: 'ArcGIS',
		[Stack.QGIS]: 'QGIS',
	};
	return labels[stack] ?? Stack[stack];
};

export const projects: Project[] = [
	{
		Title: 'Foredeck',
		Subtitle: 'Finance and investment management platform',
		Date: [new Date(2025, 6), new Date(2026, 1)] as [Date, Date],
		Summary:
			'Side project for an integrated investment platform to research, analyze and allocate financial investments across multiple assets and institutions. Features include portfolio tracking, performance analytics, dividend tracking, and tools to compare investment opportunities.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1eNOMK21ldaRImFDsHho4O008lQUE7twF',
		Stack: [Stack.Typescript, Stack.React, Stack.Python, Stack.Supabase],
	},
	{
		Title: 'Graph-Hop',
		Subtitle: 'Version control for Grasshopper definitions.',
		Date: [new Date(2024, 10), new Date(2024, 10)] as [Date, Date],
		Summary:
			'Visual programming languages often struggle with version control. Graph-Hop allows users to compare different versions of Grasshopper definitions seamlessly. Recognized as the Best Collaborative Hack at the AEC Tech NYC 2024 hackathon.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1F9WzTLy2bsP3wtUOHqamMcZgJRu3OEMl',
		Video: 'https://lh3.googleusercontent.com/d/1Er1OtLOGGOD2NFB5Dx7wYuF0oOCbYakf',
		Stack: [Stack.CSharp, Stack.React, Stack.Typescript, Stack.ThreeJS],
		GitHub: 'https://github.com/graphhop',
	},
	{
		Title: 'Branch Concept',
		Subtitle: 'Structural design and analysis software',
		Date: [new Date(2023, 7), new Date(2025, 5)] as [Date, Date],
		Summary:
			'Branch 3D is a software suite to design, analyze and document structural systems. It includes a graphical modeler and a structural analysis engine.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1sSb6JZ9gZCtDX96n3JHFCNt0KigPgy3J',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://branch3d.com/',
	},
	{
		Title: 'Branch Detailing',
		Subtitle:
			'Structural modelling and documentation software focused on mass timber buildings',
		Date: [new Date(2023, 7), new Date(2025, 5)] as [Date, Date],
		Summary:
			'Branch 3D is a software suite to design, analyze and document structural systems. It includes parametric modelling and drawing generators.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1WfZ_CFLgLck4PhRBO0X4-PR8MPPq0jZ-',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://branch3d.com/',
	},
	{
		Title: 'Intelligent City',
		Subtitle: 'Architectural design and fabrication software',
		Date: [new Date(2022, 4), new Date(2023, 6)] as [Date, Date],
		Summary:
			'Worked on Delta, a software suite to streamline design and documentation for prefabricated and modular homes. Includes a 3D modelling tool to assess feasibility, generate components, and create construction documentation for CNC and robotic fabrication.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/11sjkm_g2NN8R-_E1GNYUzCNFfa-tGKl7',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://intelligent-city.com/',
		GitHub: 'https://github.com/nicholasmartino-ic',
	},
	{
		Title: 'Property Feasibility Estimator',
		Subtitle: 'Quick and accurate property value estimates.',
		Date: [new Date(2021, 3), new Date(2022, 3)] as [Date, Date],
		Summary:
			'Property investors need a fast way to estimate value based on specific parameters. This app includes Mapbox integration for visualizing property locations, providing an interactive experience for real estate analysis.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1F0HTbit9548bgeCbi4S3-zUt-HrIij8c',
		Stack: [Stack.VueJS, Stack.MongoDB, Stack.Mapbox],
		Link: 'https://nicholasmartino.github.io/krahn-gis-app/',
		GitHub: 'https://github.com/nicholasmartino/krahn-gis-app',
	},
	{
		Title: 'Typological Design Generator',
		Subtitle:
			'Personal project creating urban designs based on real-world typologies.',
		Date: [new Date(2021, 1), new Date(2021, 11)] as [Date, Date],
		Summary:
			"This tool generates urban design layouts using parameters from 10 different development types. Built with Python and Plotly's Dash-Deck to create 3D visualizations for an intuitive interface.",
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1F0Rrfxt2XYKiXqzsTQo7kbfYetiqAgzl',
		Video: 'https://lh3.googleusercontent.com/d/1oVTLLTJjlmTVyijevdfY9qpkfEOmz-Aw',
		Stack: [Stack.Python, Stack.Plotly],
	},
	{
		Title: '3D Modelling Portfolio',
		Subtitle: 'An interactive portfolio showcasing my 3D modeling work.',
		Date: [new Date(2022, 1), new Date(2022, 2)] as [Date, Date],
		Summary:
			'A web app to showcase 3D models created during design school. Using Three.js, the gallery brings these models to life in an immersive experience.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1ExmlAuKpG2fKyilg3kDJ8MLql4lm4XIq',
		Stack: [Stack.ThreeJS],
		Link: 'https://nicholasmartino.github.io/3d-portfolio/',
		GitHub: 'https://github.com/nicholasmartino/3d-portfolio',
	},
	{
		Title: 'Time Management Dashboard',
		Subtitle: 'Tool to track and analyze hours spent across calendars.',
		Date: [new Date(2021, 10), new Date(2022, 2)] as [Date, Date],
		Summary:
			'A dashboard that scrapes .ics calendar files and summarizes hours spent across events and calendars. Great for gaining insights into time management.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1EwlF0IbxnOXVDByfXRzRz2ahMYwRYNNv',
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/calendar-dashboard',
	},
	{
		Title: 'Site Subdivision Tool',
		Subtitle: 'Freelance project for generating subdivided site layouts.',
		Date: [new Date(2021, 12), new Date(2022, 0)] as [Date, Date],
		Summary:
			'An app to help users quickly subdivide sites based on geometry and parameters. Mapbox integration makes it easy to visualize subdivided plots in real-world locations.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1F0Xr1xXpGd0i3bH3WbEOuuEuABjJfUIP',
		Stack: [Stack.VueJS, Stack.Mapbox],
		Link: 'https://nicholasmartino.github.io/site-divider/',
		GitHub: 'https://github.com/nicholasmartino/site-divider',
	},
	{
		Title: 'Neighborhood Typology Sandbox',
		Subtitle:
			'A deep dive into urban neighborhood patterns using machine learning.',
		Date: [new Date(2021, 11), new Date(2022, 3)] as [Date, Date],
		Summary:
			'A collaborative project applying machine learning to identify and classify neighborhood types. We analyzed urban patterns based on land use, street networks, building forms, and urban forestry.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1EucjE8tPz02vVmilKDDvxPMpkfesMXWj',
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/urban-design-sandbox',
	},
	{
		Title: 'Future Scenarios for Municipal Climate Action',
		Subtitle: '',
		Date: [new Date(2021, 11), new Date(2022, 2)] as [Date, Date],
		Summary:
			'This research delivers interactive cross-sectoral data about policy strategies for changes to urban form to address climate action and urban livability. It generates measured future what-if scenarios for population, built form, energy, mobility, and urban greening.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/197m35c1FERjJrpQc9os2tRytauMcrEcX',
		Stack: [Stack.Python, Stack.ArcGIS],
		Link: 'https://future-scenarios-for-municipal-climate-action-ubc.hub.arcgis.com/',
		GitHub: 'https://github.com/nicholasmartino/urban-energy-scenarios',
	},
	{
		Title: 'Spatial Network Reach Analysis',
		Subtitle:
			'Exploring urban connectivity through spatial network analysis.',
		Date: [new Date(2020, 1), new Date(2020, 8)] as [Date, Date],
		Summary:
			'Analyzed how well-connected urban spaces are by analyzing spatial networks using R. The project visualized the reach of urban networks, revealing how different areas are linked or isolated.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1EysxviO5SrTpXw5wwhA3RRtM9g8-5_PT',
		Stack: [Stack.R],
		Link: 'https://www.opengeomatics.ca/network-analysis.html',
		GitHub: 'https://github.com/nicholasmartino/geomatics-textbook',
	},
	{
		Title: 'Modeling Pedestrian Walking Patterns',
		Subtitle: 'A study of how people move through cities.',
		Date: [new Date(2019, 6), new Date(2020, 0)] as [Date, Date],
		Summary:
			'This project models how pedestrians navigate urban spaces, analyzing movement patterns. Built with Python and PostgreSQL to shed light on how public space design impacts walking behavior.',
		Description: '',
		Image: 'https://lh3.googleusercontent.com/d/1F-9daa97wcUGAmRlYyOBVuhZxbzfVQx0',
		Stack: [Stack.Python, Stack.Postgres],
		Link: 'https://dl.acm.org/doi/abs/10.5555/3390098.3390117',
	},
].sort((a, b) => b.Date[1].getTime() - a.Date[1].getTime());
