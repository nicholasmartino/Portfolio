import { useEffect, useRef, useState } from 'react';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { XIcon } from '../../assets/svg/XIcon';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import {
	TextureLoader,
	LineSegments,
	Shape,
	ShapeGeometry,
	EdgesGeometry,
	Mesh,
} from 'three';

type Project = {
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
const projects: Project[] = [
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

	const getCardDimensions = () => {
		const factor = 0.0033;
		const height = window.innerHeight * (factor * window.devicePixelRatio);
		return {
			cardHeight: height,
			cardWidth: window.innerWidth * factor * window.devicePixelRatio,
			spacing:
				(window.innerWidth * (factor * window.devicePixelRatio)) / 33,
		};
	};

	const [cardDimensions, setCardDimensions] = useState(getCardDimensions());

	useEffect(() => {
		const handleResize = () => {
			setCardDimensions(getCardDimensions());
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	const { cardWidth, cardHeight, spacing } = cardDimensions;

	return (
		<div className="grid grid-cols-3 gap-4 mt-10">
			{openProject != undefined && (
				<div>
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
								subtitle={p.Subtitle}
								description={p.Description}
								image={p.Image}
								highlighted={i == openProject}
								width={cardWidth}
								height={cardHeight}
								cameraX={openProject * spacing}
							/>
						))}
					</Carousel>
				</div>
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
				<Image
					src={project.Image}
					alt={project.Title}
					className="rounded-xl object-cover"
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

type ImageProps = {
	src: string;
	alt: string;
	className?: string;
};

const Image = ({ src, alt, className }: ImageProps) => {
	return (
		<img
			src={src}
			alt={alt}
			className={`w-full h-full opacity-90 ${className}`}
			loading="lazy"
		/>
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
			<ambientLight intensity={0.2} />
			<directionalLight intensity={5} position={[10, 10, 10]} />
			<pointLight intensity={5} position={[10, 10, 10]} />
			<group>{children}</group>
		</scene>
	);
};

const RoundedOutline = ({
	width,
	height,
}: {
	width: number;
	height: number;
}) => {
	const shapeRef = useRef<Mesh>(null);
	const lineRef = useRef<LineSegments>(null);

	// Create a rounded rectangle shape with typed parameters
	const createRoundedRectShape = (
		width: number,
		height: number,
		radius: number
	): Shape => {
		const shape = new Shape();
		const x = -width / 2;
		const y = -height / 2;

		shape.moveTo(x + radius, y);
		shape.lineTo(x + width - radius, y);
		shape.quadraticCurveTo(x + width, y, x + width, y + radius);
		shape.lineTo(x + width, y + height - radius);
		shape.quadraticCurveTo(
			x + width,
			y + height,
			x + width - radius,
			y + height
		);
		shape.lineTo(x + radius, y + height);
		shape.quadraticCurveTo(x, y + height, x, y + height - radius);
		shape.lineTo(x, y + radius);
		shape.quadraticCurveTo(x, y, x + radius, y);

		return shape;
	};

	// Define dimensions for the rounded rectangle
	const shape: Shape = createRoundedRectShape(width, height, 0.15);

	// Use the edges of the geometry to create an outline
	const geometry: ShapeGeometry = new ShapeGeometry(shape);
	const edges: EdgesGeometry = new EdgesGeometry(geometry);

	return (
		<>
			<mesh ref={shapeRef} geometry={geometry}>
				<meshStandardMaterial
					color="white"
					attach="material"
					opacity={0.2}
					transparent
				/>
			</mesh>
			<lineSegments ref={lineRef} geometry={edges}>
				<lineBasicMaterial color="darkgray" />
			</lineSegments>
		</>
	);
};

type CarouselCardProps = {
	position: number;
	title: string;
	subtitle: string;
	description: string;
	image: string;
	width: number;
	height: number;
	cameraX: number;
	highlighted?: boolean;
};

const CarouselCard = (props: CarouselCardProps) => {
	const {
		position,
		title,
		subtitle,
		description,
		image,
		width,
		height,
		cameraX,
		highlighted,
	} = props;

	const customEase = (t: number) => t * (3 - t); // A simple ease-out

	// Create animated springs for position, rotation, and scale
	const { posX, posZ, rotY, scale, opacity } = useSpring({
		posX: highlighted
			? position
			: position < cameraX
				? position - width * 2
				: position + width / 1, // Move to the center when highlighted
		posZ: highlighted ? 0 : -5, // Move forward when highlighted
		rotY: highlighted
			? 0 // No rotation for the highlighted card (facing forward)
			: position < cameraX
				? 0 // Rotate slightly clockwise
				: -Math.PI / 1.5, // Rotate slightly counterclockwise
		scale: highlighted ? 1 : 0.8, // Scale up when highlighted
		opacity: highlighted ? 1 : 0.2,
		config: {
			tension: 90,
			friction: 15,
			mass: 0.01, // Adjust for smoothness
			easing: customEase, // Apply custom easing function
		},
		delay: highlighted ? 100 : 0, // Add a slight delay to the scaling for better fluidity
	});

	const texture = useLoader(TextureLoader, image);

	const titleX = -width / 2;
	const titleY = highlighted ? height * 0.5 : height * 0.45;
	return (
		<a.mesh
			position-x={posX}
			position-z={posZ}
			rotation-y={rotY}
			scale={scale}
		>
			<RoundedOutline width={width * 1.1} height={height * 1.1} />

			{/* Adding image as a plane */}
			{highlighted && (
				<>
					<mesh position={[width / 4.6, 0, -0.02]}>
						{/* Slightly in front of the box */}
						<planeGeometry
							attach="geometry"
							args={[
								width * 0.66,
								(width * 0.66 * texture.image.height) /
									texture.image.width,
							]}
						/>{' '}
						{/* Updated to planeGeometry */}
						<meshBasicMaterial
							attach="material"
							map={texture}
						/>{' '}
						{/* Image texture */}
					</mesh>
				</>
			)}

			<Text
				position={[titleX, titleY, 0.2]}
				fontSize={0.2}
				color="#777777"
				anchorX="left"
				anchorY="top"
				fontWeight={700}
			>
				{highlighted ? title : ''}
			</Text>

			<Text
				position={[titleX + 0.012, titleY - 0.3, 0.2]}
				overflowWrap="break-word"
				fontSize={0.12}
				color="#77777"
				anchorX="left"
				anchorY="top"
				maxWidth={width * 0.38}
			>
				{highlighted ? subtitle : ''}
			</Text>

			<Text
				position={[titleX, 0, 0.2]}
				overflowWrap="break-word"
				fontSize={0.1}
				color="#777777"
				anchorX="left"
				anchorY="middle"
				textAlign="left"
				maxWidth={width * 0.36}
			>
				{highlighted ? description : ''}
			</Text>
		</a.mesh>
	);
};
