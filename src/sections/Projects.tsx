import { lazy, Suspense, useEffect, useState } from 'react';
import { SquareArrowOutUpRight } from 'lucide-react';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { Project, projects } from '../../content/Projects';
import { Card } from '../components/Card';

const Carousel = lazy(() =>
	import('../components/Carousel').then((m) => ({ default: m.Carousel }))
);
const CarouselCard = lazy(() =>
	import('../components/Carousel').then((m) => ({
		default: m.CarouselCard,
	}))
);

export const Projects = () => {
	const [openProject, setOpenProject] = useState<number | undefined>(
		undefined
	);

	const openCarousel = (i: number) => {
		setOpenProject(i);
		document.body.classList.add('overflow-hidden');
	};

	const closeCarousel = () => {
		setOpenProject(undefined);
		document.body.classList.remove('overflow-hidden');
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

	useEffect(() => {
		if (openProject != undefined) {
			document.body.classList.add('overflow-hidden');
		} else {
			document.body.classList.remove('overflow-hidden');
		}

		return () => {
			document.body.classList.remove('overflow-hidden');
		};
	}, [openProject]);

	const getCardDimensions = () => {
		if (typeof window === 'undefined') {
			return { cardHeight: 300, cardWidth: 500, spacing: 20 };
		}
		const factor = 0.0033;
		const dpr = window.devicePixelRatio;

		// Calculate the camera's visible width at z=0
		// (default R3F PerspectiveCamera: z=5, fov=75)
		const cameraZ = 5;
		const fov = 75;
		const aspect = window.innerWidth / window.innerHeight;
		const visibleHeight =
			2 * cameraZ * Math.tan((fov / 2) * (Math.PI / 180));
		const visibleWidth = visibleHeight * aspect;

		const rawCardWidth = window.innerWidth * factor * dpr;
		const cardWidth = Math.min(rawCardWidth, visibleWidth * 0.75);
		const height = window.innerHeight * (factor * dpr);

		return {
			cardHeight: height,
			cardWidth,
			spacing: cardWidth / 22,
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

	const { cardWidth, spacing } = cardDimensions;

	const isOpen = openProject != undefined;

	return (
		<div className="grid md:grid-cols-3 gap-4 mt-10">
			{isOpen && (
				<Suspense fallback={null}>
					<Carousel
							position={openProject ?? 0}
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
									summary={p.Summary}
									imageUrl={p.Image}
									gitHubUrl={p.GitHub}
									demoUrl={p.Link}
									highlighted={i == openProject}
									width={cardWidth}
								/>
							))}
					</Carousel>
				</Suspense>
			)}
			{projects.map((project: Project, i: number) => (
				<Card
					key={project.Title + i}
					title={project.Title}
					subtitle={project.Subtitle}
					summary={project.Summary}
					imageUrl={project.Image}
					date={project.Date}
					clickHandler={() => openCarousel(i)}
					interact={openProject == undefined}
				>
					{project.Link && (
						<a
							href={project.Link}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Open ${project.Title} demo`}
							className="inline-flex items-center text-gray-500 hover:text-gray-700"
						>
							<SquareArrowOutUpRight size={18} />
						</a>
					)}
					{project.GitHub && (
						<a
							href={project.GitHub}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`View ${project.Title} source on GitHub`}
							className="inline-flex items-center text-gray-500 hover:text-gray-700"
						>
							<GitHubIcon fontSize="small" />
						</a>
					)}
				</Card>
			))}
		</div>
	);
};
