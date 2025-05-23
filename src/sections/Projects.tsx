import { Link } from '@mui/icons-material';
import { useLoader } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { Texture } from 'three';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { Project, projects } from '../../content/Projects';
import { Card } from '../components/Card';
import { Carousel, CarouselCard } from '../components/Carousel';
import { PortfolioTextureLoader } from '../utils/PortfolioTextureLoader';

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

	const texturizedProjects: { project: Project; texture: Texture }[] =
		projects.map((p) => {
			const texture = useLoader(PortfolioTextureLoader, p.Image);
			return { project: p, texture: texture };
		});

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
						{texturizedProjects.map((p, i) => (
							<CarouselCard
								key={p.project.Title + i}
								position={i * spacing}
								title={p.project.Title}
								subtitle={p.project.Subtitle}
								description={p.project.Description}
								texture={p.texture}
								highlighted={i == openProject}
								width={cardWidth}
								height={cardHeight}
								cameraX={openProject * spacing}
							/>
						))}
					</Carousel>
				</div>
			)}
			{texturizedProjects.map((p, i) => (
				<Card
					key={p.project.Title + i}
					title={p.project.Title}
					texture={p.texture}
					date={p.project.Date}
					clickHandler={() => openCarousel(i)}
					interact={openProject == undefined}
				>
					<div className="flex gap-2">
						{p.project.Link && (
							<Link
								className="hover:fill-gray-400 group-hover:opacity-100 opacity-0"
								onClick={(
									e: React.MouseEvent<SVGSVGElement>
								) => {
									e.stopPropagation();
									window.open(p.project.Link);
								}}
							/>
						)}
						{p.project.GitHub && (
							<GitHubIcon
								className="hover:fill-gray-400 group-hover:opacity-100 opacity-0"
								onClick={(
									e: React.MouseEvent<SVGSVGElement>
								) => {
									e.stopPropagation();
									window.open(p.project.GitHub);
								}}
							/>
						)}
					</div>
				</Card>
			))}
		</div>
	);
};
