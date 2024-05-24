import { useThree, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';

export const Scene = () => {
	useThree(({ camera }) => {
		console.log(camera.position);
		camera.position.set(1, 2, 5);
	});

	const gltf = useLoader(GLTFLoader, './assets/gltf/terrain.gltf');
	console.log('gltf', gltf);

	// print the center of the imported gltf
	console.log('position', gltf.scene.position);

	// print the size of glttf bounding box
	const box = new THREE.Box3().setFromObject(gltf.scene);
	console.log('box', box.getSize(new THREE.Vector3()));

	return (
		<scene>
			<primitive object={gltf.scene} />
			<mesh
				visible
				userData={{ hello: 'world' }}
				position={new THREE.Vector3(0, 0, 0)}
				rotation={new THREE.Euler(Math.PI / 2, 0, 0)}
				geometry={new THREE.SphereGeometry(1, 16, 16)}
				material={
					new THREE.MeshBasicMaterial({
						color: new THREE.Color('hotpink'),
						transparent: true,
					})
				}
			/>
		</scene>
	);
};
