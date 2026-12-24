import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ResumePrint } from './sections/ResumePrint';

export const renderApp = () =>
	renderToString(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	);

export const renderResume = () =>
	renderToString(
		<React.StrictMode>
			<ResumePrint />
		</React.StrictMode>
	);
