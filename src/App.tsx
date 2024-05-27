import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Stats } from '@react-three/drei';

export const App = () => {
	return (
		<>
			<Canvas className="w-full h-full">
				<Scene />
				<axesHelper args={[5]} />
				<Stats />
			</Canvas>
		</>
	);
};
