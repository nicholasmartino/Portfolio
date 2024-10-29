import { NodeData, SpeckleLoader, TreeNode, WorldTree } from '@speckle/viewer';
import dotenv from 'dotenv';
import { useEffect, useState } from 'react';
import * as THREE from 'three';

dotenv.config();

export const Site = () => {
	const [geometries, setGeometries] = useState<THREE.BufferGeometry[]>([]);

	const convertNodeDataToBufferGeometry = (nodeData: NodeData) => {
		const geometry = nodeData.renderView?.renderData.geometry;
		const index = geometry?.attributes?.INDEX;
		const position = geometry?.attributes?.POSITION;
		const bakeTransform = geometry?.bakeTransform;

		if (!index || !position || !bakeTransform) return null;

		const bufferGeometry = new THREE.BufferGeometry();

		// Create the index attribute and set it to the geometry
		const indexArray = new Uint16Array(index);
		bufferGeometry.setIndex(new THREE.BufferAttribute(indexArray, 1));

		// Create the position attribute and set it to the geometry
		const positionArray = new Float32Array(position);
		bufferGeometry.setAttribute(
			'position',
			new THREE.BufferAttribute(positionArray, 3)
		);

		bufferGeometry.computeBoundingBox();
		bufferGeometry.computeVertexNormals();

		return bufferGeometry;
	};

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
		const loader = new SpeckleLoader(
			tree,
			process.env.STREAM_URL ?? '',
			process.env.AUTH_TOKEN
		);
		loader.load().then(() => {
			const geometryNodes: NodeData[] = [];
			getGeometryRecursive(tree.root, geometryNodes);
			const meshes = geometryNodes
				.map((g) => convertNodeDataToBufferGeometry(g))
				.filter((g) => g !== null) as THREE.BufferGeometry[];

			setGeometries(meshes);
			console.log(meshes.length, ' meshes downloaded ', meshes);
		});
	}, []);

	return (
		<object3D>
			{geometries.map((geometry, index) => (
				<mesh
					castShadow={true}
					key={index}
					geometry={geometry}
					material={
						new THREE.MeshPhysicalMaterial({
							color: 'white',
							roughness: 0.5,
						})
					}
				></mesh>
			))}
		</object3D>
	);
};
