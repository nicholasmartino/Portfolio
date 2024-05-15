import { Suspense } from 'react';
import './App.css';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

export const App = () => {
	return (
		<>
			<Canvas className="w-1 m-0">
				<Suspense></Suspense>
				<mesh
					visible
					userData={{ hello: 'world' }}
					position={new THREE.Vector3(1, 2, 3)}
					rotation={new THREE.Euler(Math.PI / 2, 0, 0)}
					geometry={new THREE.SphereGeometry(1, 16, 16)}
					material={
						new THREE.MeshBasicMaterial({
							color: new THREE.Color('hotpink'),
							transparent: true,
						})
					}
				/>
			</Canvas>
		</>
	);
};
