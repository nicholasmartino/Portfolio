import { Canvas } from '@react-three/fiber';
import { Scene } from '../components/Scene';
import Typewriter from 'typewriter-effect';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { LinkedInIcon } from '../../assets/svg/LinkedInIcon';
import { ClickableIcon } from '../components/ClickableIcon';

export const Home = () => {
	return (
		<div className="flex flex-row w-full h-full">
			<div className="w-6/12 text-left items-center flex pb-52 text-gray-700">
				<div className="flex-col">
					<h1 className="font-bold text-6xl">Nicholas Martino</h1>
					<div className="text-2xl">
						<Typewriter
							options={{
								strings: [
									'Software Engineer',
									'Full Stack Developer',
									'Creative Developer',
								],
								autoStart: true,
								loop: true,
							}}
						/>
					</div>
					<IconStack />
				</div>
			</div>
			<div className="w-6/12">
				<Canvas shadows>
					<Scene />
				</Canvas>
			</div>
		</div>
	);
};

const IconStack = () => {
	return (
		<div className="flex flex-row mt-8 gap-8">
			<ClickableIcon icon={LinkedInIcon} />
			<ClickableIcon icon={GitHubIcon} />
		</div>
	);
};
