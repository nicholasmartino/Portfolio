import React from 'react';
import { Canvas } from '@react-three/fiber';
import SpeckleViewer from './components/SpeckleViewer';

const App = () => {
	return (
		<Canvas>
			<SpeckleViewer
				streamId="d780235d92"
				objectId="b84666dc7fead947e1882db74cd51004"
			/>
		</Canvas>
	);
};

export default App;
