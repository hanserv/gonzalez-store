import {Loader2} from 'lucide-react';
import {useDeleteDelivery} from '@/admin/hooks/deliveries/useDeleteDelivery';
import type {Delivery} from '@/admin/interfaces/delivery.interface';
import {Button} from '@/components/ui/button';
import {
	AlertDialog,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface DeleteDeliveryDialogProps {
	delivery: Delivery | null;
	onClose: () => void;
}

export const DeleteDeliveryDialog = ({
	delivery,
	onClose,
}: DeleteDeliveryDialogProps) => {
	const {mutate, isPending} = useDeleteDelivery();

	const handleDelete = () => {
		if (!delivery) return;
		mutate(delivery.id, {onSuccess: onClose});
	};

	return (
		<AlertDialog
			open={!!delivery}
			onOpenChange={(open) => {
				if (!open && !isPending) onClose();
			}}
		>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>¿Eliminar delivery?</AlertDialogTitle>
					<AlertDialogDescription>
						Vas a eliminar a "{delivery?.name}" ({delivery?.code}). Esta acción
						no se puede deshacer, su código no se volverá a usar y dejará de
						aparecer en la tienda.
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
