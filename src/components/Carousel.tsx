import { a, useSpring } from '@react-spring/three';
import { Html } from '@react-three/drei';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import React, { useEffect, useRef } from 'react';
import { EdgesGeometry, LineSegments, Mesh, Shape, ShapeGeometry } from 'three';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { XIcon } from '../../assets/svg/XIcon';
import { useCarouselStore } from '../stores/carouselStore';
import { PortfolioTextureLoader } from '../utils/PortfolioTextureLoader';
import { SquareArrowOutUpRightIcon } from 'lucide-react';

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
	const totalCards = children.length;
	const setCameraX = useCarouselStore((s) => s.setCameraX);

	// Sync cameraX store whenever position/spacing changes
	useEffect(() => {
		setCameraX(position * spacing);
	}, [position, spacing, setCameraX]);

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
				<CarouselScene>{children}</CarouselScene>
			</Canvas>
		</div>
	);
};

type CarouselSceneProps = {
	children: React.ReactElement<typeof CarouselCard>[];
};

const CarouselScene = (props: CarouselSceneProps) => {
	const { children } = props;
	const { camera } = useThree();

	useFrame(() => {
		const targetX = useCarouselStore.getState().cameraX;
		camera.position.x = MathUtils.lerp(camera.position.x, targetX, 0.08);
	});

	return (
		<scene>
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
	const geometryRef = useRef<ShapeGeometry | null>(null);
	const edgesRef = useRef<EdgesGeometry | null>(null);

	const { width, height, positionX, positionY } = props;

	// Create geometry only once and cache it
	if (!geometryRef.current) {
		const createRoundedRectShape = (
			width: number,
			height: number,
			radius: number
		): Shape => {
			const shape = new Shape();
			// Center the shape around origin to match plane geometry positioning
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

		const shape: Shape = createRoundedRectShape(width, height, 0.15);
		geometryRef.current = new ShapeGeometry(shape);
		edgesRef.current = new EdgesGeometry(geometryRef.current);
	}

	return (
		<>
			<mesh
				ref={shapeRef}
				geometry={geometryRef.current!}
				position={[positionX, positionY, 0]}
			>
				<meshStandardMaterial
					color="white"
					attach="material"
					opacity={0.02}
					transparent
				/>
			</mesh>
			<lineSegments
				ref={lineRef}
				geometry={edgesRef.current!}
				position={[positionX, positionY, 0]}
			>
				<lineBasicMaterial color="darkgray" />
			</lineSegments>
		</>
	);
};

const normalizeSize = (size: number) => {
	return size * window.devicePixelRatio;
};

type CarouselCardProps = {
	position: number;
	title: string;
	subtitle: string;
	description: string;
	imageUrl?: string;
	width: number;
	gitHubUrl?: string;
	demoUrl?: string;
	highlighted?: boolean;
};

const CarouselCardComponent = (props: CarouselCardProps) => {
	const {
		position,
		title,
		subtitle,
		description,
		imageUrl,
		width,
		gitHubUrl,
		demoUrl,
		highlighted,
	} = props;

	const cameraX = useCarouselStore((s) => s.cameraX);

	// Hooks must be called unconditionally - always call useLoader
	// Use a 1x1 transparent pixel as fallback if no imageUrl is provided
	const fallbackUrl =
		'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
	const texture = useLoader(PortfolioTextureLoader, imageUrl || fallbackUrl);

	const customEase = (t: number) => t * (3 - t);

	const { posX, posZ, rotY, scale } = useSpring({
		posX: highlighted
			? position
			: position < cameraX
				? position - width * 1.25
				: (position + width * 2.5) / window.devicePixelRatio,
		posZ: highlighted ? 0 : -5,
		rotY: highlighted
			? 0
			: position < cameraX
				? Math.PI / 2
				: -Math.PI / 1.2,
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

	// Return early if no texture
	if (!texture) {
		return null;
	}

	const imageWidth = width * 0.6;
	const imgElement = texture.image as HTMLImageElement;
	const naturalImgWidth = imgElement?.naturalWidth || 1;
	const naturalImgHeight = imgElement?.naturalHeight || 1;
	const imageHeight = (imageWidth * naturalImgHeight) / naturalImgWidth;

	const imagePosition = [-width * 0.2, 0, 0];

	return (
		<a.mesh
			position-x={posX}
			position-z={posZ}
			rotation-y={rotY}
			scale={scale}
		>
			<RoundedOutline
				width={imageWidth + 0.1618}
				height={imageHeight + 0.1618}
				positionX={imagePosition[0]}
				positionY={imagePosition[1]}
			/>

			{highlighted && texture && (
				<>
					<mesh
						position={[imagePosition[0], imagePosition[1], -0.02]}
					>
						<planeGeometry
							attach="geometry"
							args={[imageWidth, imageHeight]}
						/>
						<meshBasicMaterial
							attach="material"
							map={texture}
							toneMapped={false}
						/>
					</mesh>
				</>
			)}

			<Html
				position={[
					-width / 2,
					+imageHeight / 2 + normalizeSize(0.33),
					0,
				]}
				className="text-md w-screen text-base h-full"
			>
				<h2 className="text-lg absolute top-0 left-0 font-bold">
					{highlighted ? title : ''}
				</h2>
				<p className="text-md absolute top-6 left-0 text-base">
					{highlighted ? subtitle : ''}
				</p>
			</Html>

			<Html
				position={[
					imagePosition[0] + imageWidth / 2 + normalizeSize(0.1),
					imagePosition[1] + imageHeight / 2,
					0,
				]}
				className="text-md"
			>
				<p className="absolute text-sm w-96">
					{highlighted ? description : ''}
				</p>
			</Html>

			{highlighted && (
				<Html
					position={[
						imagePosition[0] + imageWidth / 2 + normalizeSize(0.1),
						imagePosition[1] - imageHeight / 2 + normalizeSize(0.1),
						0,
					]}
					className="text-md flex gap-2"
				>
					{demoUrl && (
						<SquareArrowOutUpRightIcon
							className="text-gray-400 hover:text-gray-500 hover:cursor-pointer"
							onClick={() => window.open(demoUrl, '_blank')}
						/>
					)}

					{gitHubUrl && (
						<GitHubIcon
							className="text-gray-400 hover:text-gray-500 hover:cursor-pointer"
							onClick={() => window.open(gitHubUrl, '_blank')}
						/>
					)}
				</Html>
			)}
		</a.mesh>
	);
};

export const CarouselCard = React.memo(CarouselCardComponent);
