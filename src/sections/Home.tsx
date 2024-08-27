import { Canvas } from '@react-three/fiber';
import { Scene } from '../components/Scene';
import Typewriter from 'typewriter-effect';

export const Home = () => {
	return (
		<div className="flex flex-row w-full h-full">
			<div className="w-1/12"></div>

			<div className="w-5/12 ml-12 text-left items-center flex pb-28 text-gray-700">
				<div className="flex-col">
					<h1 className="font-bold text-6xl">Nicholas Martino</h1>
					<div className="text-2xl">
						<Typewriter
							options={{
								strings: [
									'Software Engineer',
									'Full Stack Developer',
									'Creative Developer',
								],
								autoStart: true,
								loop: true,
							}}
						/>
					</div>
				</div>
			</div>

			<div className="w-6/12">
				<Canvas shadows>
					<Scene />
					<axesHelper />
				</Canvas>
			</div>
		</div>
	);
};
