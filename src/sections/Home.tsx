import { Canvas } from '@react-three/fiber';
import Typewriter from 'typewriter-effect';
import { GitHubIcon } from '../../assets/svg/GitHubIcon';
import { LinkedInIcon } from '../../assets/svg/LinkedInIcon';
import { ClickableIcon } from '../components/ClickableIcon';
import { Scene } from '../components/Scene';

export const Home = () => {
	return (
		<div className="md:flex flex-row w-full h-screen justify-between">
			<div className="lg:w-7/12 items-center sm:h-1/2 mt-10 flex ml-28  text-gray-700">
				<div className="flex-col text-left items-center justify-center">
					<h1 className="font-bold text-6xl">Nicholas Martino</h1>
					<TypewriterEffect />
					<SocialNetworkLinks />
				</div>
			</div>
			<div className="lg:w-5/12">
				<Canvas shadows>
					<Scene />
				</Canvas>
			</div>
		</div>
	);
};

const TypewriterEffect = () => {
	return (
		<div className="flex flex-row text-2xl">
			<p className="pr-2">I'm</p>
			<div className="text-cyan-500 font-bold">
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
		</div>
	);
};

const SocialNetworkLinks = () => {
	return (
		<div className="flex flex-row mt-8 gap-8">
			<ClickableIcon
				icon={GitHubIcon}
				link="https://github.com/nicholasmartino/"
			/>
			<ClickableIcon
				icon={LinkedInIcon}
				link="https://www.linkedin.com/in/nicmartino/"
			/>
		</div>
	);
};
