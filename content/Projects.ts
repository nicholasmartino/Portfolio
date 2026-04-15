export type Project = {
	Title: string;
	Subtitle: string;
	Date: [Date, Date];
	Description: string;
	Stack: Stack[];
	Image: string;
	Video?: string;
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
	Supabase,
	ArcGIS,
	QGIS,
}

export const projects: Project[] = [
	{
		Title: 'Foredeck',
		Subtitle: 'Finance and investment management platform',
		Date: [new Date(2025, 6), new Date(2026, 1)] as [Date, Date],
		Description:
			'Side project for an integrated investment platform to research, analyze and allocate financial investments across multiple assets and institutions. \n\n Features include portfolio tracking across multiple accounts, performance analytics with historical benchmarking, dividend tracking, and tools to compare investment opportunities. The platform aggregates data from various brokerages to provide a unified view of net worth and asset allocation.',
		Image: 'https://lh3.googleusercontent.com/d/11YazGzwE2nmemSaB1ziZFTFDMIFhi_kV',
		Stack: [Stack.Typescript, Stack.React, Stack.Python, Stack.Supabase],
	},
	{
		Title: 'Graph-Hop',
		Subtitle: 'Version control for Grasshopper definitions.',
		Date: [new Date(2024, 10), new Date(2024, 10)] as [Date, Date],
		Description:
			'Visual programming languages often struggle with version control, making it difficult to track changes in scripts. Graph-Hop addresses this challenge by providing a solution that allows users to compare different versions of their Grasshopper definitions seamlessly. This innovative tool was recognized as the Best Collaborative Hack at the AEC Tech NYC 2024 hackathon.',
		Image: 'https://lh3.googleusercontent.com/d/1F9WzTLy2bsP3wtUOHqamMcZgJRu3OEMl',
		Video: 'https://lh3.googleusercontent.com/d/1Er1OtLOGGOD2NFB5Dx7wYuF0oOCbYakf',
		Stack: [Stack.CSharp, Stack.React, Stack.Typescript, Stack.ThreeJS],
		GitHub: 'https://github.com/graphhop',
	},
	{
		Title: 'Branch Concept',
		Subtitle: 'Structural design and analysis software',
		Date: [new Date(2023, 7), new Date(2025, 5)] as [Date, Date],
		Description:
			'Branch 3D is a software suite to design, analyze and document structural systems. It includes a graphical modeler and a structural analysis engine.',
		Image: 'https://lh3.googleusercontent.com/d/1tpEPepoau0yTmJU92E-TNe7YdLNM9v6z',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://branch3d.com/',
	},
	{
		Title: 'Branch Detailing',
		Subtitle:
			'Structural modelling and documentation software focused on mass timber buildings',
		Date: [new Date(2023, 7), new Date(2025, 5)] as [Date, Date],
		Description:
			'Branch 3D is a software suite to design, analyze and document structural systems. It includes parametric modelling and drawing generators.',
		Image: 'https://lh3.googleusercontent.com/d/1WfZ_CFLgLck4PhRBO0X4-PR8MPPq0jZ-',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://branch3d.com/',
	},
	{
		Title: 'Intelligent City',
		Subtitle: 'Architectural design and fabrication software',
		Date: [new Date(2022, 4), new Date(2023, 6)] as [Date, Date],
		Description:
			'The housing market requires a new approach to design and construction. \n\nAt Intelligent City, I worked on Delta, a software suite to streamline design and documentation for prefabricated and modular homes. This included a 3D modelling tool to assess project feasibility, generate building components, and create construction documentation. The software also generates machine-readable fabrication drawings for CNC and robotic fabrication.',
		Image: 'https://lh3.googleusercontent.com/d/11sjkm_g2NN8R-_E1GNYUzCNFfa-tGKl7', // 'https://intelligent-city.com/wp-content/uploads/2020/11/Intelligent-City-PROCESS_top_HD-2.mp4',
		Stack: [Stack.CSharp, Stack.VueJS, Stack.Python],
		Link: 'https://intelligent-city.com/',
		GitHub: 'https://github.com/nicholasmartino-ic',
	},
	{
		Title: 'Property Feasibility Estimator',
		Subtitle: 'Quick and accurate property value estimates.',
		Date: [new Date(2021, 3), new Date(2022, 3)] as [Date, Date],
		Description:
			'Property investors and developers often need a fast, reliable way to estimate property value based on specific parameters. \n\nI developed this app as a freelance projectto help users input key property details and get a reliable estimate of the property’s value. It includes Mapbox integration to easily visualize property locations, providing a smooth and interactive user experience for real estate analysis.',
		Image: 'https://lh3.googleusercontent.com/d/1F0HTbit9548bgeCbi4S3-zUt-HrIij8c', // feasibility-estimator.png
		Stack: [Stack.VueJS, Stack.MongoDB, Stack.Mapbox],
		Link: 'https://nicholasmartino.github.io/krahn-gis-app/',
		GitHub: 'https://github.com/nicholasmartino/krahn-gis-app',
	},
	{
		Title: 'Typological Design Generator',
		Subtitle:
			'Personal project creating urban designs based on real-world typologies.',
		Date: [new Date(2021, 1), new Date(2021, 11)] as [Date, Date],
		Description:
			'Urban designers need tools to explore multiple design scenarios efficiently across different development types. \n\nThis tool generates urban design layouts by using parameters from 10 different development types (like townhouses, mid-rises, and towers). It’s built to streamline the design process and includes a customizable feasibility study feature. I used Python and Plotly’s Dash-Deck to create 3D visualizations for an intuitive, engaging interface.',
		Image: 'https://lh3.googleusercontent.com/d/1F0Rrfxt2XYKiXqzsTQo7kbfYetiqAgzl', // typological-design-generator.gif
		Video: 'https://lh3.googleusercontent.com/d/1oVTLLTJjlmTVyijevdfY9qpkfEOmz-Aw', // typological-design-generator.mp4
		Stack: [Stack.Python, Stack.Plotly],
	},
	{
		Title: '3D Modelling Portfolio',
		Subtitle: 'An interactive portfolio showcasing my 3D modeling work.',
		Date: [new Date(2022, 1), new Date(2022, 2)] as [Date, Date],
		Description:
			'Design professionals often need a visually engaging way to showcase their work. \n\nI built this web app to showcase 3D models I created during my time in design school. Using Three.js, I designed an immersive gallery to bring these models to life, highlighting my early work and design exploration.',
		Image: 'https://lh3.googleusercontent.com/d/1ExmlAuKpG2fKyilg3kDJ8MLql4lm4XIq', // 3d-portfolio.gif
		Stack: [Stack.ThreeJS],
		Link: 'https://nicholasmartino.github.io/3d-portfolio/',
		GitHub: 'https://github.com/nicholasmartino/3d-portfolio',
	},
	{
		Title: 'Time Management Dashboard',
		Subtitle: 'Tool to track and analyze hours spent across calendars.',
		Date: [new Date(2021, 10), new Date(2022, 2)] as [Date, Date],
		Description:
			'Managing multiple calendars across personal and professional life can be overwhelming. \n\nI built this dashboard to scrape .ics calendar files and summarize the hours spent across different events and calendars. It’s a great tool for gaining insights into how time is managed, especially for busy professionals balancing multiple calendars.',
		Image: 'https://lh3.googleusercontent.com/d/1EwlF0IbxnOXVDByfXRzRz2ahMYwRYNNv', // calendar-dashboard.png
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/calendar-dashboard',
	},
	{
		Title: 'Site Subdivision Tool',
		Subtitle: 'Freelance project for generating subdivided site layouts.',
		Date: [new Date(2021, 12), new Date(2022, 0)] as [Date, Date],
		Description:
			'Site planners often need quick, automated solutions for subdividing large plots based on specific regulations and parameters. \n\nI created this app to help users quickly subdivide sites based on their geometry and specific parameters. The integration with Mapbox makes it easy to visualize the subdivided plots in real-world locations.',
		Image: 'https://lh3.googleusercontent.com/d/1F0Xr1xXpGd0i3bH3WbEOuuEuABjJfUIP', // site-divider.gif
		Stack: [Stack.VueJS, Stack.Mapbox],
		Link: 'https://nicholasmartino.github.io/site-divider/',
		GitHub: 'https://github.com/nicholasmartino/site-divider',
	},
	{
		Title: 'Neighborhood Typology Sandbox',
		Subtitle:
			'A deep dive into urban neighborhood patterns using machine learning.',
		Date: [new Date(2021, 11), new Date(2022, 3)] as [Date, Date],
		Description:
			'Urban planners and researchers need advanced tools to understand complex neighborhood patterns and improve city design. \n\nThis collaborative project with elementslab and the City of Vancouver applies machine learning to identify and classify different neighborhood types. We analyzed complex urban patterns based on land use, street networks, building forms, and urban forestry, simplifying them into nine distinct types. It was fascinating to see how cities could be broken down into these key patterns.',
		Image: 'https://lh3.googleusercontent.com/d/1EucjE8tPz02vVmilKDDvxPMpkfesMXWj', // urban-types-sandbox.jpg
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/urban-design-sandbox',
	},
	{
		Title: 'Future Scenarios for Municipal Climate Action',
		Subtitle: '',
		Date: [new Date(2021, 11), new Date(2022, 2)] as [Date, Date],
		Description:
			'Predicting the long-term effects of proposed changes that involve inter-related urban systems, such as land use, transportation, buildings, energy supply, and urban forests is challenging. This research delivers interactive cross-sectoral data about policy strategies for changes to urban form to address both climate action and urban livability to inform long range urban planning. The research generates measured future what-if scenarios for changes to population, built form, building energy, mobility, and urban greening. This platform communicates the results of the research to planners, the public and elected officials.',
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
		Description:
			'Understanding how urban spaces connect can reveal valuable insights for city planning and infrastructure development. \n\nI explored how well-connected urban spaces are by analyzing spatial networks using R. The project focused on visualizing the reach of urban networks, revealing how different areas are linked or isolated.',
		Image: 'https://lh3.googleusercontent.com/d/1EysxviO5SrTpXw5wwhA3RRtM9g8-5_PT', // network-reach-analysis.gif
		Stack: [Stack.R],
		Link: 'https://www.opengeomatics.ca/network-analysis.html',
		GitHub: 'https://github.com/nicholasmartino/geomatics-textbook',
	},
	{
		Title: 'Modeling Pedestrian Walking Patterns',
		Subtitle: 'A study of how people move through cities.',
		Date: [new Date(2019, 6), new Date(2020, 0)] as [Date, Date],
		Description:
			'Urban designers and planners need a better understanding of how pedestrians interact with city layouts to create more walkable and livable environments. \n\nThis project models how pedestrians navigate urban spaces, analyzing their movement patterns. Built with Python and PostgreSQL, it aims to shed light on how the design of public spaces impacts walking behavior, offering insights for improving walkability in cities.',
		Image: 'https://lh3.googleusercontent.com/d/1F-9daa97wcUGAmRlYyOBVuhZxbzfVQx0', // walking-patterns.png
		Stack: [Stack.Python, Stack.Postgres],
		Link: 'https://dl.acm.org/doi/abs/10.5555/3390098.3390117',
	},
].sort((a, b) => b.Date[1].getTime() - a.Date[1].getTime());
