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
					backdropFilter:
						interact && hover
							? 'blur(10px) saturate(115%)'
							: 'blur(0px) saturate(100%)',
					WebkitBackdropFilter:
						interact && hover
							? 'blur(10px) saturate(115%)'
							: 'blur(0px) saturate(100%)',
					boxShadow:
						interact && hover
							? 'inset 0 0 0 1px rgba(255,255,255,0.2)'
							: 'none',
				}}
			>
				<div
					className="-mx-4 -mt-4 flex min-h-0 flex-col gap-1 overflow-hidden px-4 pt-4 pb-6"
					style={{
						background:
							'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.92) 65%, rgba(255,255,255,0) 100%)',
					}}
				>
					<h3 className="text-lg font-bold">{title}</h3>
					{subtitle && (
						<p className="text-sm text-gray-600">
							{subtitle}
						</p>
					)}
					{summary && hover && (
						<p className="text-xs leading-snug text-gray-600 line-clamp-3">
							{summary}
						</p>
					)}
				</div>
				<div
					className="-mx-4 -mb-4 flex shrink-0 items-end justify-between gap-2 px-4 pb-4 pt-6"
					style={{
						background:
							'linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.92) 65%, rgba(255,255,255,0) 100%)',
					}}
				>
					{children && (
						<div className="flex items-center gap-2 pointer-events-auto">
							{children}
						</div>
					)}
					<p className="ml-auto text-xs text-gray-500 text-right">
						{formatDate(date)}
					</p>
				</div>
			</div>
		</article>
	);
};
