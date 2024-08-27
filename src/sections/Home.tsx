import { Canvas } from '@react-three/fiber';
import { Scene } from '../components/Scene';

export const Home = () => {
	return (
		<div className="flex flex-row w-full h-full">
			<div className="w-1/12"></div>
			<h1 className="w-5/12 ml-12 pb-16 text-center items-center font-bold flex text-6xl text-gray-700">
				Nicholas Martino
			</h1>

			<div className="w-6/12">
				<Canvas shadows>
					<Scene />
					<axesHelper />
				</Canvas>
			</div>
		</div>
	);
};
