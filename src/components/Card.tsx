
type CardProps = {
	title: string;
	image: string;
	date: [Date, Date];
	children: React.ReactNode;
	clickHandler: () => void;
	interact?: boolean;
};

export const Card = (props: CardProps) => {
	const { title, image, date, children, clickHandler, interact } = props;

	const formatDate = (date: [Date, Date]) => {
		return `${date[0].toLocaleString('default', {
			month: 'long',
		})}, ${date[0].getFullYear()} - ${date[1].toLocaleString('default', {
			month: 'long',
		})}, ${date[1].getFullYear()}`;
	};

	// // use gifuct to extract the first frame of the gif
	// const firstFrame = parseGIF(image);

	return (
		<div
			key={title}
			className={`bg-gray-200 rounded-xl h-60 relative group ${interact ? 'pointer-events-auto' : 'pointer-events-none'}`}
			onClick={clickHandler}
		>
			{interact && (
				<Image
					src={image}
					alt={title}
					className="rounded-xl object-cover"
				/>
			)}
			<div className="absolute top-0 z-10 w-full h-full items-center flex flex-col justify-center rounded-xl hover:bg-gray-500 group-hover:bg-opacity-80 text-white transition-colors ease-in-out hover:cursor-pointer">
				<h1 className="group-hover:opacity-100 opacity-0 text-lg font-bold transition-opacity ease-in-out">
					{title}
				</h1>
				<p className="flex items-start group-hover:opacity-100 opacity-0 transition-opacity ease-in-out">
					{formatDate(date)}
				</p>
				<div className="mt-2">{children}</div>
			</div>
		</div>
	);
};

type ImageProps = {
	src: string;
	alt: string;
	className?: string;
};

const Image = ({ src, alt, className }: ImageProps) => {
	if (src.endsWith('.mp4')) {
		return (
			<video
				src={src}
				className={`w-full h-full opacity-90 ${className}`}
				autoPlay
				loop
				muted
				playsInline
			/>
		);
	} else {
		return (
			<img
				src={src}
				alt={alt}
				className={`w-full h-full opacity-90 ${className}`}
				loading="lazy"
				referrerPolicy="no-referrer"
			/>
		);
	}
};
