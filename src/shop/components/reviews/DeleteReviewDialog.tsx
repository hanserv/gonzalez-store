import {Loader2} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {
	AlertDialog,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {useDeleteReview} from '@/shop/hooks/reviews/useDeleteReview';
import type {Review} from '@/shop/interfaces/review.interface';

interface DeleteReviewDialogProps {
	review: Review | null;
	onClose: () => void;
}

export const DeleteReviewDialog = ({
	review,
	onClose,
}: DeleteReviewDialogProps) => {
	const {mutate, isPending} = useDeleteReview();

	const handleDelete = () => {
		if (!review) return;
		mutate(review.id, {onSuccess: onClose});
	};

	return (
		<AlertDialog
			open={!!review}
			onOpenChange={(open) => {
				if (!open && !isPending) onClose();
			}}
		>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>¿Eliminar reseña?</AlertDialogTitle>
					<AlertDialogDescription>
						Vas a eliminar la reseña de{' '}
						<strong>&quot;{review?.authorName}&quot;</strong>. Esta acción no se
						puede deshacer.
					</AlertDialogDescription>
				</AlertDialogHeader>

				<AlertDialogFooter>
					<Button
						type='button'
						variant='outline'
						onClick={onClose}
						disabled={isPending}
					>
						Cancelar
					</Button>
					<Button
						type='button'
						variant='destructive'
						onClick={handleDelete}
						disabled={isPending}
					>
						{isPending && <Loader2 className='animate-spin' />}
						Eliminar
					</Button>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
};
