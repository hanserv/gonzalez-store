import {Skeleton} from '@/components/ui/skeleton';

export const ReviewCardSkeleton = () => (
	<div className='flex h-full flex-col rounded-2xl bg-white p-5 shadow-xs ring-1 ring-foreground/10'>
		<div className='flex gap-0.5'>
			{Array.from({length: 5}).map((_, index) => (
				<Skeleton key={index} className='h-5 w-7 rounded-sm' />
			))}
		</div>

		<Skeleton className='mt-3 h-4 w-32' />
		<Skeleton className='mt-2 h-3 w-20' />

		<div className='mt-3 space-y-2'>
			<Skeleton className='h-3.5 w-full' />
			<Skeleton className='h-3.5 w-4/5' />
		</div>
	</div>
);
