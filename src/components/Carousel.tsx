import { a, useSpring } from '@react-spring/three';
import { Text } from '@react-three/drei';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { EdgesGeometry, LineSegments, Mesh, Shape, ShapeGeometry } from 'three';
import { XIcon } from '../../assets/svg/XIcon';
import { PortfolioTextureLoader } from '../utils/PortfolioTextureLoader';

type CarouselProps = {
	children: React.ReactElement<typeof CarouselCard>[];
	position: number;
	spacing: number;
	onClose: () => void;
	setNext: () => void;
	setPrevious: () => void;
};

export const Carousel = (props: CarouselProps) => {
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
			<directionalLight intensity={7} position={[10, 10, 10]} />
			<pointLight intensity={10} position={[10, 10, 10]} />
			<group>{children}</group>
		</scene>
	);
};

type RoundedOutlineProps = {
	width: number;
	height: number;
	positionX: number;
	positionY: number;
};

const RoundedOutline = (props: RoundedOutlineProps) => {
	const shapeRef = useRef<Mesh>(null);
	const lineRef = useRef<LineSegments>(null);

	const { width, height, positionX, positionY } = props;

	// Create a rounded rectangle shape with typed parameters
	const createRoundedRectShape = (
		width: number,
		height: number,
		radius: number
	): Shape => {
		const shape = new Shape();
		const x = positionX;
		const y = positionY;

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
					opacity={0.4}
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
	imageUrl?: string;
	width: number;
	height: number;
	cameraX: number;
	highlighted?: boolean;
};

export const CarouselCard = (props: CarouselCardProps) => {
	const {
		position,
		title,
		subtitle,
		description,
		imageUrl,
		width,
		height,
		cameraX,
		highlighted,
	} = props;

	if (!imageUrl) {
		// This component is usually part of a list that might be filtered by Projects.tsx
		// or Projects.tsx Suspense handles its loading. If it can reach here without imageUrl,
		// it means no texture to load. Render nothing or a placeholder.
		// Considering it's for a carousel, usually an image is expected.
		// For now, let's assume Projects.tsx filters out items with no p.Image for CarouselCard
		// or the <Suspense> in Projects.tsx handles this by not rendering it until imageUrl is valid.
		// If a placeholder is needed here, it would be simple: return <mesh><boxGeometry /></mesh> or null;
		// Given useLoader will suspend, this check might be redundant if Projects.tsx always provides valid imageUrl.
	}

	const texture = imageUrl
		? useLoader(PortfolioTextureLoader, imageUrl)
		: null;

	const customEase = (t: number) => t * (3 - t);

	const { posX, posZ, rotY, scale } = useSpring({
		posX: highlighted
			? position
			: position < cameraX
				? position - width * 1.8
				: (position + width * 2) / window.devicePixelRatio,
		posZ: highlighted ? 0 : -5,
		rotY: highlighted ? 0 : position < cameraX ? 0 : -Math.PI / 1.5,
		scale: highlighted ? 1 : 0.8,
		opacity: highlighted ? 1 : 0.2,
		config: {
			tension: 90,
			friction: 15,
			mass: 0.01,
			easing: customEase,
		},
		delay: highlighted ? 100 : 0,
	});

	const titleX = -width / 2 + 0.15;
	const titleY = highlighted ? height * 0.5 : height * 0.45;

	const imageWidth = width * 0.6;
	const imgElement = texture?.image as HTMLImageElement;
	const naturalImgWidth = imgElement?.naturalWidth || 1;
	const naturalImgHeight = imgElement?.naturalHeight || 1;
	const imageHeight = (imageWidth * naturalImgHeight) / naturalImgWidth;

	if (!texture) {
		// Or return a placeholder mesh if this CarouselCard must render something
		return null;
	}

	return (
		<a.mesh
			position-x={posX}
			position-z={posZ}
			rotation-y={rotY}
			scale={scale}
		>
			<RoundedOutline
				width={width}
				height={imageHeight}
				positionX={-width / 2}
				positionY={-imageHeight / 2}
			/>

			<CarouselCardText
				title={highlighted ? title : ''}
				subtitle={highlighted ? subtitle : ''}
				description={highlighted ? description : ''}
				titleX={titleX}
				titleY={titleY}
				maxWidth={width * 0.38}
			/>

			{highlighted && texture && (
				<>
					<mesh position={[-width * 0.2, 0, -0.02]}>
						<planeGeometry
							attach="geometry"
							args={[imageWidth, imageHeight]}
						/>
						<meshBasicMaterial attach="material" map={texture} />
					</mesh>
				</>
			)}
		</a.mesh>
	);
};

type CarouselCardTextProps = {
	title: string;
	subtitle: string;
	description: string;
	titleX: number;
	titleY: number;
	maxWidth: number;
};

const CarouselCardText = (props: CarouselCardTextProps) => {
	const { title, subtitle, description, titleX, titleY, maxWidth } = props;

	return (
		<>
			<Text
				position={[titleX, titleY, 0.2]}
				fontSize={0.15 * window.devicePixelRatio}
				color="#777777"
				anchorX="left"
				anchorY="top"
				fontWeight={700}
			>
				{title}
			</Text>

			<Text
				position={[
					titleX + 0.012,
					titleY - 0.25 * window.devicePixelRatio,
					0.2,
				]}
				overflowWrap="break-word"
				fontSize={0.08 * window.devicePixelRatio}
				color="#77777"
				anchorX="left"
				anchorY="top"
				maxWidth={maxWidth}
			>
				{subtitle}
			</Text>

			<Text
				position={[1.1, 0, 0.2]}
				overflowWrap="break-word"
				fontSize={0.06 * window.devicePixelRatio}
				color="#777777"
				anchorX="left"
				anchorY="middle"
				textAlign="left"
				maxWidth={maxWidth * 0.9}
			>
				{description}
			</Text>
		</>
	);
};
