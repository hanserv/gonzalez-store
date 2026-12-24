export type HowToBuyOrientation = 'landscape' | 'portrait';

export interface HowToBuyVideo {
	orientation: HowToBuyOrientation;
	youtubeId: string;
	width: number;
	height: number;
}

// Real video dimensions, so the player frame matches the content and YouTube
// does not add black bars
export const HOW_TO_BUY_VIDEOS: Record<HowToBuyOrientation, HowToBuyVideo> = {
	landscape: {
		orientation: 'landscape',
		youtubeId: 'B5aNPqwLNQs',
		width: 2560,
		height: 1080,
	},
	portrait: {
		orientation: 'portrait',
		youtubeId: 'Wf9ExHEiOzg',
		width: 592,
		height: 1280,
	},
};

// The video is picked from the viewport orientation when the dialog opens
export const pickHowToBuyVideo = (): HowToBuyVideo =>
	window.matchMedia('(orientation: portrait)').matches
		? HOW_TO_BUY_VIDEOS.portrait
		: HOW_TO_BUY_VIDEOS.landscape;
