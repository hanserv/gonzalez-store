import {useMutation, useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {setDeliveryActiveAction} from '@/admin/actions/deliveries/set-delivery-active.action';
import {
	DELIVERY_ERROR_MESSAGES,
	DeliveryError,
} from '@/admin/errors/delivery.error';

export const useSetDeliveryActive = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: setDeliveryActiveAction,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: ['deliveries']});
			toast.success('Estado del delivery actualizado.');
		},
		onError: (error) => {
			toast.error(
				error instanceof DeliveryError
					? DELIVERY_ERROR_MESSAGES[error.code]
					: 'No se pudo actualizar el estado del delivery.',
			);
		},
	});
};
