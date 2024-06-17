import { useEffect } from 'react';
import * as THREE from 'three';
import dat from 'dat.gui';

export const useDatGui = (camera: THREE.PerspectiveCamera) => {
	useEffect(() => {
		const gui = new dat.GUI();

		const params = {
			cameraX: camera.position.x,
			cameraY: camera.position.y,
			cameraZ: camera.position.z,
			fov: camera.fov,
		};

		gui.add(params, 'cameraX', -50, 50).onChange((value) => {
			camera.position.x = value;
			camera.updateProjectionMatrix();
		});

		gui.add(params, 'cameraY', -50, 50).onChange((value) => {
			camera.position.y = value;
			camera.updateProjectionMatrix();
		});

		gui.add(params, 'cameraZ', -50, 50).onChange((value) => {
			camera.position.z = value;
			camera.updateProjectionMatrix();
		});

		gui.add(params, 'fov', 1, 180).onChange((value) => {
			camera.fov = value;
			camera.updateProjectionMatrix();
		});

		return () => {
			gui.destroy();
		};
	}, [camera]);
};

export default useDatGui;
