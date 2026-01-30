import { create } from 'zustand';

type CarouselStore = {
	cameraX: number;
	setCameraX: (x: number) => void;
};

export const useCarouselStore = create<CarouselStore>((set) => ({
	cameraX: 0,
	setCameraX: (x: number) => set({ cameraX: x }),
}));
