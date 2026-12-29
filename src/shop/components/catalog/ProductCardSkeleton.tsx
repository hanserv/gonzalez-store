import {Skeleton} from '@/components/ui/skeleton';
import {cn} from '@/lib/utils';
import {CardDivider} from '@/shop/components/catalog/CardDivider';

interface ProductCardSkeletonProps {
	compact?: boolean;
}

export const ProductCardSkeleton = ({
	compact = false,
}: ProductCardSkeletonProps) => (
	<div className='overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-foreground/10'>
		<Skeleton className='aspect-square w-full rounded-none' />

		<CardDivider />

		<div
			className={cn(
				'flex items-end justify-between gap-3 p-4',
				compact &&
					'max-sm:flex-col max-sm:items-stretch max-sm:gap-2 max-sm:p-3',
			)}
		>
			<div className='w-full space-y-2.5'>
				<Skeleton className='h-3 w-16' />
				<Skeleton className='h-4 w-3/4' />
			</div>

			<Skeleton
				className={cn(
					'h-6 w-20 shrink-0',
					compact && 'max-sm:h-5 max-sm:w-16 max-sm:self-start',
				)}
			/>
		</div>
	</div>
);
