import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Stats } from '@react-three/drei';
import { SideMenu } from './components/SideMenu';
import '@radix-ui/themes/styles.css';

export const App = () => {
	return (
		<div className="w-full h-full bg-gray-100">
			<div className="flex flex-row w-full h-full">
				<SideMenu className="w-1/12" />

				<h1 className="w-4/12 pb-44 text-center items-center font-bold flex text-6xl text-gray-700">
					Nicholas Martino
				</h1>

				<div className="w-7/12">
					<Canvas shadows>
						<Scene />
						<axesHelper />
						<Stats />
					</Canvas>
				</div>
			</div>
		</div>
	);
};
