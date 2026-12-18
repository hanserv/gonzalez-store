import {Skeleton} from '@/components/ui/skeleton';

export const DeliveryPersonCardSkeleton = () => {
	return (
		<article className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
			<Skeleton className='aspect-[3/4] w-full rounded-none' />
			<div className='flex flex-1 flex-col items-start p-3 md:p-4'>
				<Skeleton className='h-4 w-3/4' />
				<div className='mt-2 flex items-center gap-2'>
					<Skeleton className='h-3 w-12' />
					<Skeleton className='h-5 w-16 rounded-full' />
				</div>
			</div>
		</article>
	);
};
