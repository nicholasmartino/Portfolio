import { Canvas } from '@react-three/fiber';
import { Scene } from '../components/Scene';

export const Home = () => {
	return (
		<div className="flex flex-row w-full h-full">
			<div className="w-1/12"></div>
			<h1 className="w-4/12 pb-44 text-center items-center font-bold flex text-6xl text-gray-700">
				Nicholas Martino
			</h1>

			<div className="w-7/12">
				<Canvas shadows>
					<Scene />
					<axesHelper />
				</Canvas>
			</div>
		</div>
	);
};
