import { Link } from '@mui/icons-material';
import { Suspense, useEffect, useState } from 'react';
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
		const height = window.innerHeight * (factor * window.devicePixelRatio);
		return {
			cardHeight: height,
			cardWidth: window.innerWidth * factor * window.devicePixelRatio,
			spacing:
				(window.innerWidth * (factor * window.devicePixelRatio)) / 22,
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
									highlighted={i == openProject}
									width={cardWidth}
									cameraX={openProject * spacing}
								/>
							</Suspense>
						))}
					</Carousel>
				</div>
			)}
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
