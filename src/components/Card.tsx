import { useState } from 'react';

type CardProps = {
	title: string;
	subtitle?: string;
	summary?: string;
	imageUrl: string;
	date: [Date, Date];
	children?: React.ReactNode;
	clickHandler: () => void;
	interact?: boolean;
};

const formatDate = (dateTuple: [Date, Date]) => {
	return `${dateTuple[0].toLocaleString('default', {
		month: 'long',
	})}, ${dateTuple[0].getFullYear()} - ${dateTuple[1].toLocaleString(
		'default',
		{
			month: 'long',
		}
	)}, ${dateTuple[1].getFullYear()}`;
};

export const Card = (props: CardProps) => {
	const {
		title,
		subtitle,
		summary,
		imageUrl,
		date,
		children,
		clickHandler,
		interact,
	} = props;
	const [hover, setHover] = useState(false);

	return (
		<article
			className={`border rounded-xl h-60 w-full relative isolate overflow-hidden ${
				interact ? 'group pointer-events-auto' : 'pointer-events-none'
			}`}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<img
				src={imageUrl}
				alt={subtitle ? `${title} — ${subtitle}` : title}
				loading="lazy"
				decoding="async"
				referrerPolicy="no-referrer"
				className="absolute inset-0 w-full h-full object-cover"
			/>

			{interact && (
				<button
					type="button"
					onClick={clickHandler}
					aria-label={`View details for ${title}`}
					className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent border-0 p-0"
				/>
			)}

			<div
				className="absolute inset-0 z-20 flex flex-col justify-between gap-1 p-4 text-gray-700 pointer-events-none transition-all duration-300 ease-in-out"
				style={{
					background:
						interact && hover
							? 'linear-gradient(to top, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%), linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%), linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.1) 100%)'
							: 'linear-gradient(to top, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%), linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%)',
					backdropFilter:
						interact && hover
							? 'blur(6px) saturate(115%)'
							: 'blur(0px) saturate(100%)',
					WebkitBackdropFilter:
						interact && hover
							? 'blur(6px) saturate(115%)'
							: 'blur(0px) saturate(100%)',
					boxShadow:
						interact && hover
							? 'inset 0 0 0 1px rgba(255,255,255,0.2)'
							: 'none',
				}}
			>
				<div className="flex flex-col gap-1">
					<h3 className="text-lg font-bold">{title}</h3>
					{subtitle && (
						<p className="text-sm text-gray-600">
							{subtitle}
						</p>
					)}
					{summary && hover && (
						<p className="text-xs text-gray-600 line-clamp-3">
							{summary}
						</p>
					)}
				</div>
				<div className="flex flex-col gap-1">
					<p className="text-xs text-gray-500">
						{formatDate(date)}
					</p>
					{children && (
						<div className="mt-1 flex gap-2 pointer-events-auto">
							{children}
						</div>
					)}
				</div>
			</div>
		</article>
	);
};
