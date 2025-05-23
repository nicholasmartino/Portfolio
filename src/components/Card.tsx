import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useRef, useState } from 'react';
import { Mesh, Texture } from 'three';
import { PortfolioTextureLoader } from '../utils/PortfolioTextureLoader';

type CardProps = {
	title: string;
	imageUrl?: string;
	videoUrl?: string;
	date: [Date, Date];
	children: React.ReactNode;
	clickHandler: () => void;
	interact?: boolean;
};

const CardPlaneInternal = (props: { texture: Texture }) => {
	const meshRef = useRef<Mesh>(null!);

	useFrame(() => {
		if (meshRef.current) {
			// Example: meshRef.current.rotation.x += 0.01;
		}
	});

	// Calculate the plane size to fill the entire canvas/card area
	// The camera is at z=5 with fov=50, so we need to calculate the visible area
	const distance = 5; // Camera z position
	const fov = 50 * (Math.PI / 180); // Convert to radians
	const visibleHeight = 2 * Math.tan(fov / 2) * distance;
	const visibleWidth = visibleHeight * (16 / 9); // Approximate card aspect ratio

	return (
		<mesh
			ref={meshRef}
			scale={[visibleWidth, visibleHeight, 1]}
			position={[0, 0, 0]}
		>
			<planeGeometry args={[1, 1]} />
			<meshBasicMaterial map={props.texture} transparent={false} />
		</mesh>
	);
};

export const Card = (props: CardProps) => {
	const {
		title,
		imageUrl,
		videoUrl,
		date,
		children,
		clickHandler,
		interact,
	} = props;
	const [hover, setHover] = useState(false);

	if (!imageUrl) {
		return (
			<div className="bg-gray-300 rounded-xl h-60 flex justify-center items-center text-gray-500">
				Image not available
			</div>
		);
	}

	const texture = useLoader(PortfolioTextureLoader, imageUrl);

	let videoTexture: Texture | null = null;
	if (videoUrl) {
		videoTexture = useLoader(PortfolioTextureLoader, videoUrl);
	}

	const formatDate = (dateTuple: [Date, Date]) => {
		return `${dateTuple[0].toLocaleString('default', {
			month: 'long',
		})}, ${dateTuple[0].getFullYear()} - ${dateTuple[1].toLocaleString(
			'default',
			{
				month: 'long',
			}
		)}, ${dateTuple[1].getFullYear()}`;
	};

	return (
		<div
			key={title}
			className={`bg-gray-800 rounded-xl h-60 w-full relative ${interact ? 'group pointer-events-auto' : 'pointer-events-none'}`}
			onClick={clickHandler}
			style={{ overflow: 'hidden' }}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<Canvas
				camera={{ position: [0, 0, 5], fov: 50 }}
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: '100%',
					height: '100%',
				}}
			>
				<ambientLight intensity={0.5} />
				<pointLight position={[10, 10, 10]} intensity={1} />

				{(!hover || !videoUrl) && texture && (
					<CardPlaneInternal texture={texture} />
				)}

				{hover && videoUrl && videoTexture && (
					<CardPlaneInternal texture={videoTexture} />
				)}
			</Canvas>

			<div
				className={`absolute top-0 z-10 w-full h-full flex flex-col justify-center items-center p-4 text-white bg-black bg-opacity-0 ${interact ? 'group-hover:bg-opacity-50 hover:cursor-pointer' : ''} transition-all ease-in-out`}
			>
				<h1
					className={`text-lg font-bold text-center opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity`}
				>
					{title}
				</h1>
				<p
					className={`text-sm text-center opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity`}
				>
					{formatDate(date)}
				</p>
				<div
					className={`mt-2 opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity`}
				>
					{children}
				</div>
			</div>
		</div>
	);
};
