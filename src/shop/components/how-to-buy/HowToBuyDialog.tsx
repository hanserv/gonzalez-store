import type {RefObject} from 'react';
import {X} from 'lucide-react';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from '@/components/ui/dialog';
import type {HowToBuyVideo} from '@/shop/data/how-to-buy';

interface HowToBuyDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	video: HowToBuyVideo;
	finalFocus: RefObject<HTMLButtonElement | null>;
}

const getDialogWidth = (video: HowToBuyVideo) => {
	const ratio = video.width / video.height;

	if (video.orientation === 'portrait') {
		return `min(92vw, calc((100dvh - 7rem) * ${ratio}))`;
	}

	return `min(92vw, 56rem, calc((100dvh - 7rem) * ${ratio}))`;
};

const HowToBuyDialog = ({
	open,
	onOpenChange,
	video,
	finalFocus,
}: HowToBuyDialogProps) => {
	const src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&playsinline=1&hl=es`;

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				showCloseButton={false}
				overlayClassName='bg-black/70'
				finalFocus={finalFocus}
				className='flex max-w-none flex-col gap-0 overflow-hidden rounded-xl bg-black p-0 text-white ring-white/10 sm:max-w-none'
				style={{width: getDialogWidth(video)}}
			>
				<div className='flex h-14 shrink-0 items-center justify-between gap-3 pr-2 pl-4'>
					<DialogTitle className='text-sm font-semibold text-white md:text-base'>
						Cómo comprar en nuestra tienda
					</DialogTitle>
					<DialogDescription className='sr-only'>
						Mira el paso a paso para hacer tu pedido.
					</DialogDescription>
					<DialogClose
						render={
							<button
								type='button'
								aria-label='Cerrar'
								className='flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:outline-none motion-reduce:transition-none'
							>
								<X className='size-5' />
							</button>
						}
					/>
				</div>

				<div
					className='w-full bg-black'
					style={{aspectRatio: `${video.width} / ${video.height}`}}
				>
					<iframe
						src={src}
						title='Cómo comprar en nuestra tienda'
						allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
						allowFullScreen
						referrerPolicy='strict-origin-when-cross-origin'
						className='block h-full w-full border-0'
					/>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default HowToBuyDialog;
