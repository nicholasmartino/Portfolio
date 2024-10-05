export type Project = {
	Title: string;
	Subtitle: string;
	Date: Date;
	Description: string;
	Image: string;
	Stack: Stack[];
	Link?: string;
	GitHub?: string;
};

enum Stack {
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
}

const imgPath = (img: string) => `../horizons/assets/img/${img}`;

export const projects: Project[] = [
	{
		Title: 'Branch 3D',
		Subtitle: 'Structural analysis software',
		Date: new Date(2024, 1),
		Description: '',
		Image: 'https://video.wixstatic.com/video/f23e0a_9acf635eb9c0460eab0f515bd888c6ba/360p/mp4/file.mp4',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		GitHub: '',
	},
	{
		Title: 'Intelligent City',
		Subtitle: 'Intelligent city',
		Date: new Date(2022, 4),
		Description: '',
		Image: 'https://intelligent-city.com/wp-content/uploads/2020/11/Intelligent-City-PROCESS_top_HD-2.mp4',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		GitHub: '',
	},
	{
		Title: 'Property Feasibility Estimator',
		Subtitle:
			'Freelance tool for quick and accurate property value estimates.',
		Date: new Date(2022, 1),
		Description:
			'Property investors and developers often need a fast, reliable way to estimate property value based on specific parameters. \n\nI developed this app to help users input key property details and get a reliable estimate of the property’s value. It includes Mapbox integration to easily visualize property locations, providing a smooth and interactive user experience for real estate analysis.',
		Image: imgPath('feasibility-estimator.png'),
		Stack: [Stack.VueJS, Stack.MongoDB, Stack.Mapbox],
	},
	{
		Title: 'Typological Design Generator',
		Subtitle:
			'Personal project creating urban designs based on real-world typologies.',
		Date: new Date(2021, 11),
		Description:
			'Urban designers need tools to explore multiple design scenarios efficiently across different development types. \n\nThis tool generates urban design layouts by using parameters from 10 different development types (like townhouses, mid-rises, and towers). It’s built to streamline the design process and includes a customizable feasibility study feature. I used Python and Plotly’s Dash-Deck to create 3D visualizations for an intuitive, engaging interface.',
		Image: imgPath('typological-design-generator.gif'),
		Stack: [Stack.Python, Stack.Plotly],
	},
	{
		Title: '3D Modelling Portfolio',
		Subtitle: 'An interactive portfolio showcasing my 3D modeling work.',
		Date: new Date(2021, 10),
		Description:
			'Design professionals often need a visually engaging way to showcase their work. \n\nI built this web app to showcase 3D models I created during my time in design school. Using Three.js, I designed an immersive gallery to bring these models to life, highlighting my early work and design exploration.',
		Image: imgPath('portfolio-3d-static.gif'),
		Stack: [Stack.ThreeJS],
		GitHub: 'https://github.com/nicholasmartino/3d-portfolio',
	},
	{
		Title: 'Time Management Dashboard',
		Subtitle: 'Tool to track and analyze hours spent across calendars.',
		Date: new Date(2021, 9),
		Description:
			'Managing multiple calendars across personal and professional life can be overwhelming. \n\nI built this dashboard to scrape .ics calendar files and summarize the hours spent across different events and calendars. It’s a great tool for gaining insights into how time is managed, especially for busy professionals balancing multiple calendars.',
		Image: imgPath('calendar-dashboard.png'),
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/calendar-dashboard',
	},
	{
		Title: 'Site Subdivision Tool',
		Subtitle: 'Freelance project for generating subdivided site layouts.',
		Date: new Date(2021, 6),
		Description:
			'Site planners often need quick, automated solutions for subdividing large plots based on specific regulations and parameters. \n\nI created this app to help users quickly subdivide sites based on their geometry and specific parameters. The integration with Mapbox makes it easy to visualize the subdivided plots in real-world locations.',
		Image: imgPath('site-divider.gif'),
		Stack: [Stack.VueJS, Stack.Mapbox],
		GitHub: 'https://github.com/nicholasmartino/site-divider',
	},
	{
		Title: 'Neighborhood Typology Sandbox',
		Subtitle:
			'A deep dive into urban neighborhood patterns using machine learning.',
		Date: new Date(2021, 8),
		Description:
			'Urban planners and researchers need advanced tools to understand complex neighborhood patterns and improve city design. \n\nThis collaborative project with elementslab and the City of Vancouver applies machine learning to identify and classify different neighborhood types. We analyzed complex urban patterns based on land use, street networks, building forms, and urban forestry, simplifying them into nine distinct types. It was fascinating to see how cities could be broken down into these key patterns.',
		Image: imgPath('urban-types-sandbox.jpg'),
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/urban-design-sandbox',
	},
	{
		Title: 'Spatial Network Reach Analysis',
		Subtitle:
			'Exploring urban connectivity through spatial network analysis.',
		Date: new Date(2021, 7),
		Description:
			'Understanding how urban spaces connect can reveal valuable insights for city planning and infrastructure development. \n\nI explored how well-connected urban spaces are by analyzing spatial networks using R. The project focused on visualizing the reach of urban networks, revealing how different areas are linked or isolated.',
		Image: imgPath('network-reach-analysis.gif'),
		Stack: [Stack.R],
		GitHub: 'https://github.com/nicholasmartino/geomatics-textbook',
	},
	{
		Title: 'Modeling Pedestrian Walking Patterns',
		Subtitle: 'A study of how people move through cities.',
		Date: new Date(2021, 3),
		Description:
			'Urban designers and planners need a better understanding of how pedestrians interact with city layouts to create more walkable and livable environments. \n\nThis project models how pedestrians navigate urban spaces, analyzing their movement patterns. Built with Python and PostgreSQL, it aims to shed light on how the design of public spaces impacts walking behavior, offering insights for improving walkability in cities.',
		Image: imgPath('walking-patterns.png'),
		Stack: [Stack.Python, Stack.Postgres],
	},
].sort((a, b) => b.Date.getTime() - a.Date.getTime());
