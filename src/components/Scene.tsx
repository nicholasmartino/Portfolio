import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

import { Site } from './Site';
import { useEffect } from 'react';
import { useDatGui } from '../hooks/useDatGui';

export const Scene = () => {
	const { camera, gl, scene } = useThree();

	useEffect(() => {
		if (camera instanceof THREE.PerspectiveCamera) {
			gl.shadowMap.enabled = true;
			gl.shadowMap.type = THREE.PCFSoftShadowMap;
			gl.toneMapping = THREE.ACESFilmicToneMapping;
			gl.setPixelRatio(window.devicePixelRatio);

			camera.fov = 45;
			camera.position.set(5, -15, 8);
			camera.lookAt(5, 0, 4);
			camera.updateProjectionMatrix();

			scene.background = new THREE.Color(0xeeeeee);
		}
	}, [camera, gl, scene]);

	useDatGui(camera as THREE.PerspectiveCamera);

	return (
		<scene>
			<ambientLight intensity={Math.PI / 3} />
			<pointLight
				position={[-10, -10, -10]}
				decay={0}
				intensity={Math.PI / 3}
			/>
			<Site />
			<mesh
				visible
				userData={{ hello: 'world' }}
				position={new THREE.Vector3(0, 0, 0)}
				rotation={new THREE.Euler(Math.PI / 2, 0, 0)}
				geometry={new THREE.SphereGeometry(0.1, 5, 5)}
				material={
					new THREE.MeshBasicMaterial({
						color: new THREE.Color('white'),
						transparent: true,
					})
				}
			/>
		</scene>
	);
};
