export const MIN_WIDTH = 1024;
export const MIN_HEIGHT = 768;

export const checkScreenResolution = (): boolean => {
	return window.innerWidth >= MIN_WIDTH && window.innerHeight >= MIN_HEIGHT;
};
