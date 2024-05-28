import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

import { Site } from './Site';

export const Scene = () => {
	useThree(({ camera, gl, scene }) => {
		gl.shadowMap.enabled = true;
		gl.shadowMap.type = THREE.PCFSoftShadowMap;
		gl.toneMapping = THREE.ACESFilmicToneMapping;
		gl.setPixelRatio(window.devicePixelRatio);

		camera.position.set(5, -15, 4);
		camera.lookAt(5, 0, 0);
		camera.updateProjectionMatrix();

		scene.background = new THREE.Color(0xeeeeee);
	});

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
