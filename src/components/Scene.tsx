import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import useDatGui from '../hooks/useDatGui';

export const Scene = () => {
	const { camera, gl, scene, size } = useThree();
	const cubeMesh = useRef<THREE.Mesh>(null);

	useEffect(() => {
		if (camera instanceof THREE.PerspectiveCamera) {
			gl.shadowMap.enabled = true;
			gl.shadowMap.type = THREE.PCFSoftShadowMap;
			gl.setPixelRatio(window.devicePixelRatio);

			camera.fov = 45;
			camera.aspect = size.width / size.height;
			camera.near = 0.01;
			camera.far = 100;
			camera.position.set(4, 4, 4);
			camera.lookAt(0, 0, 0);
			camera.updateProjectionMatrix();

			scene.background = null; // Set as null to match the alpha transparent background
			scene.fog = new THREE.Fog(0xa0a0a0, 10, 500);
		}

		const handleResize = () => {
			camera.updateProjectionMatrix();
			gl.setSize(size.width, size.height, false);
			gl.setPixelRatio(window.devicePixelRatio);
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [camera, gl, scene, size]);

	useFrame(() => {
		const timer = 0.0001 * Date.now();
		if (cubeMesh.current) {
			cubeMesh.current.rotation.y = timer * Math.PI;
			cubeMesh.current.rotation.z = timer * Math.PI;
		}
	});

	useDatGui(camera as THREE.PerspectiveCamera);

	return (
		<>
			<ambientLight intensity={0.25} color={0x404040} />
			<hemisphereLight
				intensity={1}
				color={0xffffff}
				groundColor={0x444444}
				position={[0, 100, 0]}
			/>
			<directionalLight
				color={0xffffff}
				position={[0, 40, 50]}
				castShadow
				shadow-camera-top={50}
				shadow-camera-bottom={-25}
				shadow-camera-left={-25}
				shadow-camera-right={25}
				shadow-camera-near={0.1}
				shadow-camera-far={200}
				shadow-mapSize-width={1024}
				shadow-mapSize-height={1024}
			/>
			<mesh ref={cubeMesh} position={[0, 0.6, 0]}>
				<boxGeometry />
				<meshPhysicalMaterial
					color={0xffffff}
					metalness={0.9}
					roughness={0.0}
					reflectivity={0.8}
				/>
			</mesh>
		</>
	);
};
