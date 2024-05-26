import { useThree } from '@react-three/fiber';
import { NodeData, SpeckleLoader, TreeNode, WorldTree } from '@speckle/viewer';
import { useEffect, useState } from 'react';
import * as THREE from 'three';

export const Scene = () => {
	useThree(({ camera }) => {
		camera.position.set(2, 3, 20);
	});

	const streamUrl =
		'https://app.speckle.systems/streams/d780235d92/objects/b84666dc7fead947e1882db74cd51004';
	const authToken = '9a4d094bd149bce0e054f20ce9561d46355f017ec2';

	const [meshes, setMeshes] = useState<THREE.Mesh[]>([]);

	const getGeometryRecursive = (node: TreeNode, geometries: NodeData[]) => {
		if (node.children?.length > 0) {
			node.children.map((c: TreeNode) => {
				if (c) return getGeometryRecursive(c, geometries);
			});
		}

		const speckleType = node.model.raw.speckle_type;
		if (speckleType?.includes('Geometry')) {
			geometries.push(node.model as NodeData);
		}

		return geometries;
	};

	useEffect(() => {
		const tree = new WorldTree();
		const loader = new SpeckleLoader(tree, streamUrl, authToken);
		loader.load().then((e: boolean) => {
			console.log(e);

			const geometryNodes: NodeData[] = [];
			getGeometryRecursive(tree.root, geometryNodes);

			const meshes = geometryNodes
				.map((g) => {
					const geometry = g.renderView?.renderData.geometry;
					const index = geometry?.attributes?.INDEX;
					const position = geometry?.attributes?.POSITION;
					const bakeTransform = geometry?.bakeTransform;

					if (!index || !position || !bakeTransform) return null;

					console.log('position', position);

					// Create a new BufferGeometry instance
					const bufferGeometry = new THREE.BufferGeometry();

					// Create the index attribute and set it to the geometry
					const indexArray = new Uint16Array(index);
					bufferGeometry.setIndex(
						new THREE.BufferAttribute(indexArray, 1)
					);

					// Create the position attribute and set it to the geometry
					const positionArray = new Float32Array(position);
					bufferGeometry.setAttribute(
						'position',
						new THREE.BufferAttribute(positionArray, 3)
					);

					// Now bufferGeometry is ready to be used with a mesh
					const material = new THREE.MeshBasicMaterial({
						color: 0x00ff00,
					});

					return new THREE.Mesh(bufferGeometry, material);
				})
				.filter((g) => g !== null) as THREE.Mesh[];

			setMeshes(meshes);
			console.log('meshes', meshes);
		});
	}, []);

	return (
		<scene>
			{meshes.map((mesh, index) => (
				<primitive key={index} object={mesh} />
			))}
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
