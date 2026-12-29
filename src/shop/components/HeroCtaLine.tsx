import {Link} from 'react-router';
import {cn} from '@/lib/utils';

export const HeroCtaLine = () => {
	return (
		<Link
			to='/store'
			className={cn(
				'group mt-3 inline-flex flex-col items-center pb-2 text-neutral-950',
				'focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-gonzalez-red focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 focus-visible:outline-none',
				'sm:hidden',
			)}
		>
			<span className='inline-flex items-center gap-2 text-xs leading-none font-semibold tracking-[0.22em] uppercase'>
				Ver tienda
				<span
					aria-hidden='true'
					className='inline-block text-sm leading-none transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 motion-reduce:transition-none'
				>
					→
				</span>
			</span>
			<span aria-hidden='true' className='mt-1.5 h-1 w-full self-stretch bg-gonzalez-red' />
		</Link>
	);
};
