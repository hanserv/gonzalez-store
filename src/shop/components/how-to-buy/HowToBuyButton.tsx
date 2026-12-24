import {lazy, Suspense, useRef, useState} from 'react';
import {CirclePlay} from 'lucide-react';
import {
	pickHowToBuyVideo,
	type HowToBuyVideo,
} from '@/shop/data/how-to-buy';

const loadHowToBuyDialog = () => import('./HowToBuyDialog');

const HowToBuyDialog = lazy(loadHowToBuyDialog);

export const HowToBuyButton = () => {
	const buttonRef = useRef<HTMLButtonElement>(null);
	const [isOpen, setIsOpen] = useState(false);
	const [hasRequestedDialog, setHasRequestedDialog] = useState(false);
	const [video, setVideo] = useState<HowToBuyVideo | null>(null);

	const preloadDialog = () => {
		void loadHowToBuyDialog();
	};

	const handleOpen = () => {
		// Pick the video once per opening, so rotating the phone while watching
		// does not reload the player
		setVideo(pickHowToBuyVideo());
		setHasRequestedDialog(true);
		setIsOpen(true);
	};

	return (
		<>
			<button
				ref={buttonRef}
				type='button'
				onClick={handleOpen}
				onMouseEnter={preloadDialog}
				onFocus={preloadDialog}
				aria-haspopup='dialog'
				aria-expanded={isOpen}
				className='fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 flex size-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-black text-white shadow-lg transition-colors duration-200 hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none md:w-auto md:px-5'
			>
				<CirclePlay className='size-5 shrink-0' />
				<span className='sr-only md:hidden'>
					Ver el video de cómo comprar
				</span>
				<span className='hidden text-sm font-semibold md:inline'>
					¿Cómo comprar?
				</span>
			</button>

			{hasRequestedDialog && video && (
				<Suspense fallback={null}>
					<HowToBuyDialog
						open={isOpen}
						onOpenChange={setIsOpen}
						video={video}
						finalFocus={buttonRef}
					/>
				</Suspense>
			)}
		</>
	);
};
