import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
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
	const { viewport } = useThree();

	useFrame(() => {
		if (meshRef.current) {
			// Example: meshRef.current.rotation.x += 0.01;
		}
	});

	const textureAspect =
		props.texture.image.width / props.texture.image.height;
	const canvasAspect = viewport.width / viewport.height;

	// "Cover" sizing: scale the plane to fill the entire visible area
	let planeWidth, planeHeight;
	if (textureAspect > canvasAspect) {
		planeHeight = viewport.height;
		planeWidth = viewport.height * textureAspect;
	} else {
		planeWidth = viewport.width;
		planeHeight = viewport.width / textureAspect;
	}

	return (
		<mesh
			ref={meshRef}
			scale={[planeWidth, planeHeight, 1]}
			position={[0, 0, 0]}
		>
			<planeGeometry args={[1, 1]} />
			<meshBasicMaterial
				map={props.texture}
				transparent={true}
				toneMapped={false}
			/>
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

	const texture = useLoader(PortfolioTextureLoader, imageUrl ?? '');
	const videoTexture = useLoader(PortfolioTextureLoader, videoUrl ?? '');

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

	if (!imageUrl && !videoUrl) {
		return (
			<div className="bg-gray-300 rounded-xl h-60 flex justify-center items-center text-gray-500">
				Image not available
			</div>
		);
	}

	return (
		<div
			key={title}
			className={`border rounded-xl h-60 w-full relative ${interact ? 'group pointer-events-auto' : 'pointer-events-none'}`}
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
				{/* Minimal lighting for Canvas (not needed for meshBasicMaterial) */}
				<ambientLight intensity={0.5} />

				{(!hover || !videoUrl) && texture && (
					<CardPlaneInternal texture={texture} />
				)}

				{hover && videoUrl && videoTexture && (
					<CardPlaneInternal texture={videoTexture} />
				)}
			</Canvas>

			<div
				className={`absolute top-0 z-10 w-full h-full flex flex-col justify-center items-center p-4 text-gray-600 transition-all duration-300 ease-in-out ${
					interact
						? `group-hover:backdrop-blur-sm group-hover:bg-white/10 group-hover:shadow-inner hover:cursor-pointer`
						: ''
				}`}
				style={{
					background:
						interact && hover
							? 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)'
							: 'transparent',
					backdropFilter:
						interact && hover ? 'blur(8px) saturate(120%)' : 'none',
					border:
						interact && hover
							? '1px solid rgba(255, 255, 255, 0.2)'
							: 'none',
					borderRadius: '12px',
				}}
			>
				<h1
					className={`text-lg font-bold text-center opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity duration-300 drop-shadow-lg`}
				>
					{title}
				</h1>
				<p
					className={`text-sm text-center opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity duration-300 drop-shadow-lg`}
				>
					{formatDate(date)}
				</p>
				<div
					className={`mt-2 opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity duration-300 drop-shadow-lg`}
				>
					{children}
				</div>
			</div>
		</div>
	);
};
