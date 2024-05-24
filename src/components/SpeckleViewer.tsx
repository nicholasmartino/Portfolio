import React, { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { Viewer, DefaultViewerParams, SpeckleLoader } from '@speckle/viewer';
import { CameraController } from '@speckle/viewer';

interface SpeckleViewerProps {
	streamId: string;
	objectId: string;
}

const SpeckleViewer: React.FC<SpeckleViewerProps> = ({
	streamId,
	objectId,
}) => {
	const { gl, scene } = useThree();
	const viewerRef = useRef<Viewer | null>(null);

	useEffect(() => {
		const viewer = new Viewer(gl.domElement, DefaultViewerParams);
		viewerRef.current = viewer;

		const initViewer = async () => {
			await viewer.init();
			viewer.createExtension(CameraController);

			const loader = new SpeckleLoader(
				viewer.getWorldTree(),
				`https://latest.speckle.dev/streams/${streamId}/objects/${objectId}`,
				''
			);

			await viewer.loadObject(loader, true);
		};

		initViewer();

		return () => {
			if (viewerRef.current) {
				viewerRef.current.dispose();
				viewerRef.current = null;
			}
		};
	}, [gl.domElement, scene, streamId, objectId]);

	return null;
};

export default SpeckleViewer;
