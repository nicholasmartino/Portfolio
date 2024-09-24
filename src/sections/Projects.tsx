// import { useState } from 'react';
import { useEffect, useState } from 'react';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { XIcon } from '../../assets/svg/XIcon';

type Project = {
	Title: string;
	Date: Date;
	Description: string;
	Image: string;
	Stack: Stack[];
	Link?: string;
	GitHub?: string;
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
	VueJS,
	Mapbox,
	Python,
	Plotly,
	ThreeJS,
	R,
}

const projects: Project[] = [
	{
		Title: 'Property Feasibility Estimator',
		Date: new Date(2022, 1),
		Description:
			'Freelance project for a property feasibility calculator. The app allows users to input property details and get an estimate of the property value. The app uses Mapbox to display the property location.',
		Image: 'feasibility-estimator.png',
		Stack: [Stack.VueJS, Stack.MongoDB, Stack.Mapbox],
	},
	{
		Title: 'Typological Design Generator',
		Date: new Date(2021, 11),
		Description:
			'This personal project is an urban development generator. It uses a typological approach to generate urban designs configurations across multiple scales based on parameters of 10 development types: Single-Unit Detached, Bungalow Court, Duplexes, Townhouse, Live/Work, Mini Mid-Rise, Courtyard, Podium Tower, Cascading Tower and Detached Tower. An integrated model estimates a rough (yet customizable) feasibility study. The frontend was developed using [Dash-Deck](https://community.plotly.com/t/initial-release-of-dash-deck-a-library-for-rendering-webgl-3d-maps-with-pydeck-and-deck-gl-in-dash/44528/14) and the whole project is written in Python.',
		Image: 'typological-design-generator.gif',
		Stack: [Stack.Python, Stack.Plotly],
	},
	{
		Title: '3D Modelling Portfolio',
		Date: new Date(2021, 10),
		Description:
			'Experimental web app to showcase a 3D modelling portfolio of works that I did back in design school.',
		Image: 'portfolio-3d-static.gif',
		Stack: [Stack.ThreeJS],
		GitHub: 'https://github.com/nicholasmartino/3d-portfolio',
	},
	{
		Title: 'Time Management Dashboard',
		Date: new Date(2021, 9),
		Description:
			'Project that scrapes data from .ics files and summarizes hours of events per calendar.',
		Image: 'calendar-dashboard.png',
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/calendar-dashboard',
	},
	{
		Title: 'Site Divider',
		Date: new Date(2021, 6),
		Description:
			'Freelance project for a site divider. The app allows users to input site geometry and parameters and get a subdivided site configuration. The app uses Mapbox to display the site location.',
		Image: 'site-divider.gif',
		Stack: [Stack.VueJS, Stack.Mapbox],
		GitHub: 'https://github.com/nicholasmartino/site-divider',
	},
	{
		Title: 'Neighborhood Type Sandbox',
		Date: new Date(2021, 8),
		Description:
			'Cities are complex systems composed of multiple parts constantly interacting with each other in nonlinear ways. Investigating the physical form urban neighborhoods is one way of better understanding such complexity. Which types of urban neighborhoods can be found when a machine is trained to look for similarities? Where can we find similarities and differences between urban spaces? This collaborative project between the elementslab and the City of Vancouver aimed to answer these questions by applying machine learning methods in an attempt to classify complex patterns into simpler types. Nine neighborhood types were identified based on land use, street network, building form and urban forestry data. A Gaussian Mixture Model algorithm was used to identify neighborhood types of 150x150m tiles.',
		Image: 'urban-types-sandbox.jpg',
		Stack: [Stack.Python, Stack.Plotly],
		GitHub: 'https://github.com/nicholasmartino/urban-design-sandbox',
	},
	{
		Title: 'Spatial Network Analysis',
		Date: new Date(2021, 7),
		Description: '',
		Image: 'network-reach-analysis.gif',
		Stack: [Stack.R],
		GitHub: 'https://github.com/nicholasmartino/geomatics-textbook',
	},
	{
		Title: 'Modelling Walking Patterns',
		Date: new Date(2021, 3),
		Description: '',
		Image: 'walking-patterns.png',
		Stack: [Stack.Python, Stack.Postgres],
	},
];

export const Projects = () => {
	const [openProject, setOpenProject] = useState<Project>();

	const openCarousel = (project: Project) => {
		setOpenProject(project);
	};

	const closeCarousel = () => {
		setOpenProject(undefined);
	};

	// Disable body scroll when component is open
	useEffect(() => {
		if (openProject != undefined) {
			document.body.classList.add('overflow-hidden');
		} else {
			document.body.classList.remove('overflow-hidden');
		}

		// Clean up when the component is unmounted or closed
		return () => {
			document.body.classList.remove('overflow-hidden');
		};
	}, [openProject]);

	return (
		<div className="grid grid-cols-3 gap-4 mt-10">
			{openProject && (
				<Carousel project={openProject} closeHandler={closeCarousel} />
			)}
			{projects
				.sort((a, b) => b.Date.getTime() - a.Date.getTime())
				.map((project: Project) => (
					<ProjectCard
						key={project.Title}
						project={project}
						clickHandler={() => openCarousel(project)}
						interact={openProject == undefined}
					/>
				))}
		</div>
	);
};

type ProjectCardProps = {
	project: Project;
	clickHandler: () => void;
	interact?: boolean;
};

const ProjectCard = ({ project, clickHandler, interact }: ProjectCardProps) => {
	return (
		<div
			key={project.Title}
			className={`bg-gray-200 rounded-xl h-60 relative group ${interact ? 'pointer-events-auto' : 'pointer-events-none'}`}
			onClick={clickHandler}
		>
			<img
				src={`../horizons/assets/img/${project.Image}`}
				alt={project.Title}
				className={`w-full h-full object-cover rounded-xl opacity-90`}
			/>
			<div className="absolute top-0 z-10 w-full h-full items-center flex flex-col justify-center rounded-xl hover:bg-gray-500 group-hover:bg-opacity-80 text-white transition-colors ease-in-out hover:cursor-pointer">
				<h1 className="group-hover:opacity-100 opacity-0 text-lg font-bold transition-opacity ease-in-out">
					{project.Title}
				</h1>
				<p className="flex items-start group-hover:opacity-100 opacity-0 transition-opacity ease-in-out">
					{project.Date.toLocaleString('default', {
						month: 'long',
					})}
					, {project.Date.getFullYear()}
				</p>
				<div className="mt-2">
					{project.GitHub && (
						<GitHubIcon
							className="hover:fill-gray-400 group-hover:opacity-100 opacity-0"
							onClick={() => window.open(project.GitHub)}
						/>
					)}
				</div>
			</div>
		</div>
	);
};

type CarouselProps = {
	project: Project;
	closeHandler: () => void;
};

const Carousel = ({ project, closeHandler }: CarouselProps) => {
	return (
		<div className="fixed left-0 top-0 bg-opacity-80 h-screen justify-between w-screen bg-white z-10">
			{project.Title}
			<XIcon
				className="hover:text-gray-50 hover:cursor-pointer"
				onClick={closeHandler}
			/>
		</div>
	);
};
