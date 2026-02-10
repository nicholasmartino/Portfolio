import { Link } from '@mui/icons-material';
import { Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { Project, projects } from '../../content/Projects';
import { Card } from '../components/Card';
import { Carousel, CarouselCard } from '../components/Carousel';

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

	useLayoutEffect(() => {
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
			<div style={{ display: isOpen ? 'block' : 'none' }}>
				<Carousel
					position={openProject ?? 0}
					onClose={closeCarousel}
					setNext={nextProject}
					setPrevious={previousProject}
					spacing={spacing}
				>
					{projects.map((p, i) => (
						<Suspense
							fallback={null}
							key={p.Title + i + '-carousel-suspense'}
						>
							<CarouselCard
								key={p.Title + i}
								position={i * spacing}
								title={p.Title}
								subtitle={p.Subtitle}
								description={p.Description}
								imageUrl={p.Image}
								gitHubUrl={p.GitHub}
								demoUrl={p.Link}
								highlighted={isOpen && i == openProject}
								width={cardWidth}
							/>
						</Suspense>
					))}
				</Carousel>
			</div>
			{projects.map((project: Project, i: number) => (
				<Suspense
					fallback={
						<div
							key={`card-placeholder-${i}`}
							className="bg-gray-200 rounded-xl h-60 flex justify-center items-center"
						>
							Loading...
						</div>
					}
					key={project.Title + i + '-card'}
				>
					<Card
						key={project.Title + i}
						title={project.Title}
						imageUrl={project.Image}
						videoUrl={project.Video}
						date={project.Date}
						clickHandler={() => openCarousel(i)}
						interact={openProject == undefined}
					>
						<div className="flex gap-2">
							{project.Link && (
								<Link
									className={`hover:fill-gray-400 opacity-0 ${openProject == undefined ? 'group-hover:opacity-100' : ''}`}
									onClick={(
										e: React.MouseEvent<SVGSVGElement>
									) => {
										e.stopPropagation();
										window.open(project.Link);
									}}
								/>
							)}
							{project.GitHub && (
								<GitHubIcon
									className={`hover:fill-gray-400 opacity-0 ${openProject == undefined ? 'group-hover:opacity-100' : ''}`}
									onClick={(
										e: React.MouseEvent<SVGSVGElement>
									) => {
										e.stopPropagation();
										window.open(project.GitHub);
									}}
								/>
							)}
						</div>
					</Card>
				</Suspense>
			))}
		</div>
	);
};
