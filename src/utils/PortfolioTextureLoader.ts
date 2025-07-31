import {
	ImageLoader,
	LoadingManager, // Alias to avoid name clash with our export
	Texture,
	TextureLoader as ThreeTextureLoader,
} from 'three';

// Custom ImageLoader that sets the referrerpolicy attribute
class ImageLoaderWithReferrerPolicy extends ImageLoader {
	constructor(manager?: LoadingManager) {
		super(manager);
	}

	load(
		url: string,
		onLoad?: (image: HTMLImageElement) => void,
		onProgress?: (event: ProgressEvent) => void,
		onError?: (event: unknown) => void
	): HTMLImageElement {
		console.log(onProgress);
		const scope = this; // To access 'this' (ImageLoader instance) in callbacks

		const image = document.createElementNS(
			'http://www.w3.org/1999/xhtml',
			'img'
		) as HTMLImageElement;

		// Set the referrer policy attribute before setting src
		image.setAttribute('referrerPolicy', 'no-referrer');

		function onImageLoad() {
			image.removeEventListener('load', onImageLoad, false);
			image.removeEventListener('error', onImageError, false);
			if (onLoad) onLoad(image);
			if (scope.manager) scope.manager.itemEnd(url);
		}

		function onImageError(event: ErrorEvent) {
			image.removeEventListener('load', onImageLoad, false);
			image.removeEventListener('error', onImageError, false);
			if (onError) onError(event); // Pass the original event if it fits 'unknown'
			if (scope.manager) {
				scope.manager.itemEnd(url);
				// Also notify the manager that an error occurred for this item
				scope.manager.itemError(url);
			}
		}

		image.addEventListener('load', onImageLoad, false);
		image.addEventListener('error', onImageError, false);

		if (url.slice(0, 5) === 'data:') {
			image.src = url;
		} else {
			// Use this.crossOrigin set by TextureLoader
			if (this.crossOrigin !== undefined && this.crossOrigin !== null) {
				image.crossOrigin = this.crossOrigin;
			}
			image.src = url;
		}

		if (scope.manager) scope.manager.itemStart(url);
		return image;
	}
}

// Custom TextureLoader that uses the ImageLoaderWithReferrerPolicy
export class PortfolioTextureLoader extends ThreeTextureLoader {
	constructor(manager?: LoadingManager) {
		super(manager);
	}

	load(
		url: string,
		onLoad?: (texture: Texture) => void,
		onProgress?: (event: ProgressEvent) => void,
		onError?: (event: ErrorEvent) => void
	): Texture {
		const texture = new Texture();

		// Instantiate our custom ImageLoader
		const loader = new ImageLoaderWithReferrerPolicy(this.manager);

		// Configure it with path and crossOrigin from this TextureLoader instance
		loader.setPath(this.path);
		loader.setCrossOrigin(this.crossOrigin);

		loader.load(
			url,
			(imageElement) => {
				texture.image = imageElement;
				texture.needsUpdate = true;
				if (onLoad) onLoad(texture);
			},
			onProgress,
			(errEvent) => {
				if (onError) {
					if (errEvent instanceof ErrorEvent) {
						onError(errEvent);
					} else {
						onError(
							new ErrorEvent('error', {
								error: errEvent,
								message: 'Image loading error',
							})
						);
					}
				}
			}
		);

		return texture;
	}
}
