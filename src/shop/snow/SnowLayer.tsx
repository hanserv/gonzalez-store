import {lazy, Suspense, useEffect, useState} from 'react';
import {SNOW_CONFIG} from './snow';

type IdleWindow = Window & {
	requestIdleCallback?: (
		callback: () => void,
		options?: {timeout: number},
	) => number;
	cancelIdleCallback?: (id: number) => void;
};

const idleWindow = window as IdleWindow;

const loadSnowfall = () => import('./Snowfall');

const Snowfall = lazy(loadSnowfall);

const isSaveData = () => {
	const connection = (
		navigator as Navigator & {connection?: {saveData?: boolean}}
	).connection;
	return connection?.saveData === true;
};

export const SnowLayer = () => {
	const [show, setShow] = useState(false);

	useEffect(() => {
		if (!SNOW_CONFIG.enabled || isSaveData()) {
			return;
		}

		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		let cancelScheduled: (() => void) | null = null;
		let loadListener: (() => void) | null = null;

		const schedule = () => {
			if (mediaQuery.matches || cancelScheduled) {
				return;
			}

			let cancelled = false;
			let idleId: number | null = null;
			let timeoutId: number | null = null;

			const start = () => {
				cancelScheduled = null;
				if (cancelled) {
					return;
				}
				setShow(true);
			};

			cancelScheduled = () => {
				cancelled = true;
				if (idleId !== null) {
					idleWindow.cancelIdleCallback?.(idleId);
				}
				if (timeoutId !== null) {
					window.clearTimeout(timeoutId);
				}
				if (loadListener) {
					window.removeEventListener('load', loadListener);
					loadListener = null;
				}
			};

			const waitIdle = () => {
				loadListener = null;
				if (cancelled) {
					return;
				}
				if (typeof idleWindow.requestIdleCallback === 'function') {
					idleId = idleWindow.requestIdleCallback(start, {timeout: 2000});
				} else {
					timeoutId = window.setTimeout(start, 1500);
				}
			};

			if (document.readyState === 'complete') {
				waitIdle();
			} else {
				loadListener = waitIdle;
				window.addEventListener('load', waitIdle, {once: true});
			}
		};

		const handlePreferenceChange = () => {
			if (mediaQuery.matches) {
				cancelScheduled?.();
				cancelScheduled = null;
				setShow(false);
			} else {
				schedule();
			}
		};

		schedule();
		mediaQuery.addEventListener('change', handlePreferenceChange);

		return () => {
			mediaQuery.removeEventListener('change', handlePreferenceChange);
			cancelScheduled?.();
			cancelScheduled = null;
		};
	}, []);

	if (!show) {
		return null;
	}

	return (
		<Suspense fallback={null}>
			<Snowfall />
		</Suspense>
	);
};
