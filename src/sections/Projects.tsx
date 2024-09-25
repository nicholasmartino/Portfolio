import { useEffect, useState } from 'react';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { XIcon } from '../../assets/svg/XIcon';
import { Canvas, useThree } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';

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
].sort((a, b) => b.Date.getTime() - a.Date.getTime());

export const Projects = () => {
	const [openProject, setOpenProject] = useState<number | undefined>(
		undefined
	);

	const openCarousel = (i: number) => {
		setOpenProject(i);
	};

	const closeCarousel = () => {
		setOpenProject(undefined);
	};

	const nextProject = () => {
		if (openProject != undefined && openProject < projects.length - 1) {
			setOpenProject(openProject + 1);
		}
	};

	const previousProject = () => {
		if (openProject != undefined && openProject > 0) {
			setOpenProject(openProject - 1);
		}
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
	}, []);

	const getCardDimensions = () => ({
		width: window.innerWidth * 0.00618,
		height: window.innerHeight * 0.00618,
		spacing: (window.innerWidth * 0.00618) / 3,
	});

	const [cardDimensions, setCardDimensions] = useState(getCardDimensions());

	useEffect(() => {
		const handleResize = () => {
			setCardDimensions(getCardDimensions());
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	const { width: cardWidth, height: cardHeight, spacing } = cardDimensions;

	return (
		<div className="grid grid-cols-3 gap-4 mt-10">
			{openProject != undefined && (
				<Carousel
					position={openProject}
					onClose={closeCarousel}
					setNext={nextProject}
					setPrevious={previousProject}
					spacing={spacing}
				>
					{projects.map((p, i) => (
						<CarouselCard
							key={p.Title + i}
							position={i * spacing}
							title={p.Title}
							description={p.Description}
							highlighted={i == openProject}
							width={cardWidth}
							height={cardHeight}
							cameraX={openProject * spacing}
						/>
					))}
				</Carousel>
			)}
			{projects.map((project: Project, i: number) => (
				<ProjectCard
					key={project.Title + i}
					project={project}
					clickHandler={() => openCarousel(i)}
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
			{interact && (
				<img
					src={`../horizons/assets/img/${project.Image}`}
					alt={project.Title}
					className={`w-full h-full object-cover rounded-xl opacity-90`}
					loading="lazy"
				/>
			)}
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
	children: React.ReactElement<typeof CarouselCard>[];
	position: number;
	spacing: number;
	onClose: () => void;
	setNext: () => void;
	setPrevious: () => void;
};

const Carousel = (props: CarouselProps) => {
	const { children, position, spacing, onClose, setNext, setPrevious } =
		props;
	const totalCards = children.length; // Number of cards

	// Handle arrow key navigation
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowRight' && position < totalCards - 1) {
				setNext();
			} else if (event.key === 'ArrowLeft' && position > 0) {
				setPrevious();
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [setNext, setPrevious, position, totalCards]);

	return (
		<div className="fixed left-0 top-0 h-screen w-screen bg-white z-10">
			<XIcon
				className="hover:text-gray-50 hover:cursor-pointer absolute top-4 right-4 z-20"
				onClick={onClose}
			/>
			<Canvas shadows>
				<CarouselScene cameraX={position * spacing}>
					{children}
				</CarouselScene>
			</Canvas>
		</div>
	);
};

type CarouselSceneProps = {
	children: React.ReactElement<typeof CarouselCard>[];
	cameraX: number;
};

const CarouselScene = (props: CarouselSceneProps) => {
	const { children, cameraX } = props;

	useThree(({ camera }) => {
		camera.position.setX(cameraX);
	});

	return (
		<scene>
			<ambientLight intensity={0.9} />
			<directionalLight position={[0, 0, 5]} intensity={0.9} />
			<group>{children}</group>
		</scene>
	);
};

type CarouselCardProps = {
	position: number;
	title: string;
	description: string;
	width: number;
	height: number;
	cameraX: number;
	highlighted?: boolean;
};

const CarouselCard = (props: CarouselCardProps) => {
	const {
		position,
		title,
		description,
		width,
		height,
		cameraX,
		highlighted,
	} = props;
	const factor = 1.1;
	const phi = 1.618; // Golden ratio

	const customEase = (t: number) => t * (3 - t); // A simple ease-out

	// Create animated springs for position, rotation, and scale
	const { posX, posZ, rotY, scale, opacity } = useSpring({
		posX: highlighted
			? position
			: position < cameraX
				? position - width / phi
				: position + width / phi, // Move to the center when highlighted
		posZ: highlighted ? 0 : -5, // Move forward when highlighted
		rotY: highlighted
			? 0 // No rotation for the highlighted card (facing forward)
			: position < cameraX
				? Math.PI / 2 // Rotate slightly clockwise
				: -Math.PI / 2, // Rotate slightly counterclockwise
		scale: highlighted ? 1 : 0.8, // Scale up when highlighted
		opacity: highlighted ? 0.7 : 0.1,
		config: {
			tension: 90,
			friction: 10,
			mass: 0.1, // Adjust for smoothness
			easing: customEase, // Apply custom easing function
		},
		delay: highlighted ? 100 : 0, // Add a slight delay to the scaling for better fluidity
	});
	return (
		<a.mesh
			position-x={posX}
			position-z={posZ}
			rotation-y={rotY}
			scale={scale}
		>
			<RoundedBox
				args={[
					highlighted ? width * factor : width,
					highlighted ? height * factor : height,
					0.02,
				]}
			>
				<a.meshStandardMaterial
					attach="material"
					color="white"
					opacity={opacity}
					transparent
				/>
			</RoundedBox>

			<Text
				position={[
					-width / 2,
					highlighted ? height * 0.5 : height * 0.45,
					0.2,
				]}
				fontSize={0.2}
				color="black"
				anchorX="left"
				anchorY="top"
			>
				{highlighted ? title : ''}
			</Text>

			<Text
				position={[
					-width / 2,
					highlighted ? height * 0.3 : height * 0.25,
					0.2,
				]}
				fontSize={0.1}
				color="black"
				anchorX="left"
				anchorY="top"
			>
				{highlighted ? description : ''}
			</Text>
		</a.mesh>
	);
};
