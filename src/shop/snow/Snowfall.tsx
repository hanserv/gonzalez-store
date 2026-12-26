import {useEffect, useRef, useState} from 'react';
import {SNOW_CONFIG} from './snow';

const MOBILE_BREAKPOINT = 768;
const MAX_PIXELS = 2_500_000;
const MAX_DPR = 1.5;
const WARMUP_MS = 1000;
const MEASURE_WINDOW_MS = 2000;
const DRAW_TOLERANCE_MS = 2;
const RESIZE_DELAY_MS = 200;
const TWO_PI = Math.PI * 2;

interface FlakeLayer {
	style: string;
	radius: number;
}

interface Flake {
	baseX: number;
	y: number;
	radius: number;
	speed: number;
	swayAmplitude: number;
	swaySpeed: number;
	phase: number;
	driftAmplitude: number;
	driftSpeed: number;
	driftPhase: number;
	layers: FlakeLayer[];
}

const createLayers = (radius: number): FlakeLayer[] => {
	const coreOpacity = 0.88 + Math.random() * 0.12;
	return [
		{
			style: 'rgba(191, 219, 254, 0.2)',
			radius: radius + 2,
		},
		{
			style: 'rgba(219, 234, 254, 0.5)',
			radius: radius + 0.9,
		},
		{
			style: `rgba(255, 255, 255, ${coreOpacity.toFixed(2)})`,
			radius,
		},
	];
};

const createFlake = (width: number, height: number): Flake => {
	// Most flakes are small and far away; a few are large and closer
	const sizeT = Math.pow(Math.random(), 1.8);
	const radius = 1.2 + sizeT * 2.8;

	return {
		baseX: Math.random() * width,
		y: Math.random() * height,
		radius,
		// Bigger flakes fall faster, as if they were closer
		speed: (30 + sizeT * 58) * (0.9 + Math.random() * 0.2),
		swayAmplitude: 8 + Math.random() * 16,
		swaySpeed: 0.6 + Math.random() * 0.8,
		phase: Math.random() * TWO_PI,
		driftAmplitude: 4 + Math.random() * 8,
		driftSpeed: 0.25 + Math.random() * 0.35,
		driftPhase: Math.random() * TWO_PI,
		layers: createLayers(radius),
	};
};

const Snowfall = () => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [stopped, setStopped] = useState(false);

	useEffect(() => {
		if (stopped) {
			return;
		}

		const canvas = canvasRef.current;
		if (!canvas) {
			return;
		}
		const ctx = canvas.getContext('2d');
		if (!ctx) {
			return;
		}

		let width = 0;
		let height = 0;
		const flakes: Flake[] = [];
		let activeCount = 0;
		let reduced = false;
		let isMobile = window.innerWidth < MOBILE_BREAKPOINT;
		let rafId = 0;
		let lastDrawTime = 0;
		let nextDrawAt = 0;
		let lastDrawnAt = 0;
		let elapsed = 0;
		let resizeTimeout: number | null = null;
		let disposed = false;

		// Safety brake state
		let resumeAt: number | null = null;
		let lastSampleAt: number | null = null;
		let measureElapsed = 0;
		let measureFrames = 0;

		const targetCount = () => {
			const base = isMobile
				? SNOW_CONFIG.flakes.mobile
				: SNOW_CONFIG.flakes.desktop;
			return reduced ? Math.max(1, Math.floor(base / 2)) : base;
		};

		const resize = () => {
			width = window.innerWidth;
			height = window.innerHeight;
			isMobile = width < MOBILE_BREAKPOINT;

			const baseDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
			const area = width * height;
			const dpr =
				area * baseDpr * baseDpr > MAX_PIXELS
					? Math.sqrt(MAX_PIXELS / area)
					: baseDpr;

			canvas.width = Math.max(1, Math.round(width * dpr));
			canvas.height = Math.max(1, Math.round(height * dpr));
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const count = targetCount();
			while (flakes.length < count) {
				flakes.push(createFlake(width, height));
			}
			activeCount = Math.min(count, flakes.length);

			for (let i = 0; i < flakes.length; i++) {
				const flake = flakes[i];
				if (flake.baseX > width) {
					flake.baseX = Math.random() * width;
				}
				if (flake.y > height) {
					flake.y = Math.random() * height;
				}
			}
		};

		const resetBrakeClock = () => {
			resumeAt = null;
			lastSampleAt = null;
			measureElapsed = 0;
			measureFrames = 0;
		};

		const stopAnimation = () => {
			disposed = true;
			window.cancelAnimationFrame(rafId);
			setStopped(true);
		};

		const trackBrake = (now: number, interval: number) => {
			if (resumeAt === null) {
				resumeAt = now;
			}
			if (now - resumeAt < WARMUP_MS) {
				return;
			}
			if (lastSampleAt === null) {
				lastSampleAt = now;
				return;
			}

			measureElapsed += interval;
			measureFrames += 1;
			lastSampleAt = now;

			if (measureElapsed < MEASURE_WINDOW_MS) {
				return;
			}

			const mean = measureElapsed / measureFrames;
			measureElapsed = 0;
			measureFrames = 0;

			// More than double the target frame interval means under 30 fps
			const threshold = 2000 / SNOW_CONFIG.maxFps;
			if (mean <= threshold) {
				return;
			}

			if (!reduced) {
				reduced = true;
				activeCount = Math.max(1, Math.floor(activeCount / 2));
				lastSampleAt = now;
			} else {
				stopAnimation();
			}
		};

		const draw = (dt: number) => {
			elapsed += dt;
			ctx.clearRect(0, 0, width, height);

			for (let i = 0; i < activeCount; i++) {
				const flake = flakes[i];
				flake.y += flake.speed * dt;
				if (flake.y - flake.radius > height) {
					flake.y = -flake.radius;
					flake.baseX = Math.random() * width;
				}

				const x =
					flake.baseX +
					Math.sin(elapsed * flake.swaySpeed + flake.phase) *
						flake.swayAmplitude +
					Math.sin(elapsed * flake.driftSpeed + flake.driftPhase) *
						flake.driftAmplitude;

				const layers = flake.layers;
				for (let j = 0; j < layers.length; j++) {
					const layer = layers[j];
					ctx.fillStyle = layer.style;
					ctx.beginPath();
					ctx.arc(x, flake.y, layer.radius, 0, TWO_PI);
					ctx.fill();
				}
			}
		};

		const frame = (now: number) => {
			if (disposed) {
				return;
			}
			rafId = window.requestAnimationFrame(frame);

			// Target-based pacing keeps frames evenly spaced on 60, 90 and 120 Hz
			// displays, instead of skipping an extra frame to catch up
			const frameInterval = 1000 / SNOW_CONFIG.maxFps;
			if (nextDrawAt === 0) {
				nextDrawAt = now;
			}
			if (now + DRAW_TOLERANCE_MS < nextDrawAt) {
				return;
			}

			const dt = lastDrawTime === 0 ? 0 : Math.min(now - lastDrawTime, 100) / 1000;
			lastDrawTime = now;
			nextDrawAt += frameInterval;
			if (now - nextDrawAt > frameInterval) {
				nextDrawAt = now;
			}

			draw(dt);

			const interval = lastDrawnAt === 0 ? 0 : now - lastDrawnAt;
			lastDrawnAt = now;
			if (interval > 0) {
				trackBrake(now, interval);
			}
		};

		const startLoop = () => {
			lastDrawTime = 0;
			nextDrawAt = 0;
			lastDrawnAt = 0;
			resetBrakeClock();
			rafId = window.requestAnimationFrame(frame);
		};

		const handleVisibility = () => {
			if (document.hidden) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			} else if (!disposed) {
				startLoop();
			}
		};

		const handleResize = () => {
			if (resizeTimeout !== null) {
				window.clearTimeout(resizeTimeout);
			}
			resizeTimeout = window.setTimeout(() => {
				resizeTimeout = null;
				resize();
			}, RESIZE_DELAY_MS);
		};

		resize();
		startLoop();
		document.addEventListener('visibilitychange', handleVisibility);
		window.addEventListener('resize', handleResize);

		return () => {
			disposed = true;
			window.cancelAnimationFrame(rafId);
			if (resizeTimeout !== null) {
				window.clearTimeout(resizeTimeout);
			}
			document.removeEventListener('visibilitychange', handleVisibility);
			window.removeEventListener('resize', handleResize);
		};
	}, [stopped]);

	if (stopped) {
		return null;
	}

	return (
		<canvas
			ref={canvasRef}
			aria-hidden='true'
			className='pointer-events-none fixed inset-0 z-30 h-full w-full'
		/>
	);
};

export default Snowfall;
