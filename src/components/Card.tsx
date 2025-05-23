import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useRef } from 'react';
import { Mesh, Texture } from 'three';
import { PortfolioTextureLoader } from '../utils/PortfolioTextureLoader';

type CardProps = {
	title: string;
	imageUrl?: string;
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

	const img = props.texture.image as HTMLImageElement;
	const aspect = img ? (img.naturalWidth || 1) / (img.naturalHeight || 1) : 1;
	const planeWidth = 4;
	const planeHeight = planeWidth / aspect;

	return (
		<mesh ref={meshRef} scale={[planeWidth, planeHeight, 1]}>
			<planeGeometry args={[1, 1]} />
			<meshBasicMaterial map={props.texture} transparent />
		</mesh>
	);
};

export const Card = (props: CardProps) => {
	const { title, imageUrl, date, children, clickHandler, interact } = props;

	if (!imageUrl) {
		return (
			<div className="bg-gray-300 rounded-xl h-60 flex justify-center items-center text-gray-500">
				Image not available
			</div>
		);
	}

	const texture = useLoader(PortfolioTextureLoader, imageUrl);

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
				{texture && <CardPlaneInternal texture={texture} />}
			</Canvas>
			<div
				className={`absolute top-0 z-10 w-full h-full flex flex-col justify-center items-center p-4 text-white bg-black bg-opacity-0 ${interact ? 'group-hover:bg-opacity-50 hover:cursor-pointer' : ''} transition-all ease-in-out`}
			>
				<h1
					className={`text-lg font-bold opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity`}
				>
					{title}
				</h1>
				<p
					className={`text-sm opacity-0 ${interact ? 'group-hover:opacity-100' : ''} transition-opacity`}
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
