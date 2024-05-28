import { Canvas, ThreeElements, useFrame } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { Stats } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

export const App = () => {
	return (
		<Canvas shadows className="w-full h-full">
			<Scene />
			<axesHelper />
			<Stats />
		</Canvas>
	);
};
