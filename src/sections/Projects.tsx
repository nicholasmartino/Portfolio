import { Link } from '@mui/icons-material';
import { useLoader } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { Texture, TextureLoader } from 'three';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { Project, projects } from '../../content/Projects';
import { Card } from '../components/Card';
import { Carousel, CarouselCard } from '../components/Carousel';

export type CachedImage = {
	htmlImage: HTMLImageElement;
	texture: Texture;
};

export const Projects = () => {
	const [cachedImages, setCachedImages] = useState<{ [key: string]: CachedImage }>({});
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

	// Disable body scroll when component is open
	useEffect(() => {
		if (openProject != undefined) {
			document.body.classList.add('overflow-hidden');
		} else {
			document.body.classList.remove('overflow-hidden');
		}

		// Cache images
		projects.forEach((project) => {
			if (!project.Image) return;
			const image = new Image();
			image.src = project.Image;
			image.onload = () => {
				const texture = useLoader(TextureLoader, image.src);
				setCachedImages((prev) => ({ ...prev, [project.Image]: { htmlImage: image, texture: texture } }));
			};
		});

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
								image={cachedImages[p.Image]}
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
				<Card
					key={project.Title + i}
					title={project.Title}
					image={project.Image}
					date={project.Date}
					clickHandler={() => openCarousel(i)}
					interact={openProject == undefined}
				>
					<div className="flex gap-2">
						{project.Link && (
							<Link
								className="hover:fill-gray-400 group-hover:opacity-100 opacity-0"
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
								className="hover:fill-gray-400 group-hover:opacity-100 opacity-0"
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
			))}
		</div>
	);
};
