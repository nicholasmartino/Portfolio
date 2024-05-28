import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Stats } from '@react-three/drei';

export const App = () => {
	return (
		<Canvas shadows className="w-full h-full">
			<Scene />
			<axesHelper />
			<Stats />
		</Canvas>
	);
};
