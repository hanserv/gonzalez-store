import {useMutation, useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {deleteDeliveryAction} from '@/admin/actions/deliveries/delete-delivery.action';
import {
	DELIVERY_ERROR_MESSAGES,
	DeliveryError,
} from '@/admin/errors/delivery.error';

export const useDeleteDelivery = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteDeliveryAction,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: ['deliveries']});
			toast.success('Delivery eliminado correctamente.');
		},
		onError: (error) => {
			toast.error(
				error instanceof DeliveryError
					? DELIVERY_ERROR_MESSAGES[error.code]
					: 'No se pudo eliminar el delivery.',
			);
		},
	});
};
