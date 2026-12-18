import {useMutation, useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {registerDeliveryShipmentAction} from '@/admin/actions/deliveries/register-delivery-shipment.action';
import {
	DELIVERY_ERROR_MESSAGES,
	DeliveryError,
} from '@/admin/errors/delivery.error';

export const useRegisterShipment = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: registerDeliveryShipmentAction,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: ['deliveries']});
			toast.success('Envío registrado.');
		},
		onError: (error) => {
			toast.error(
				error instanceof DeliveryError
					? DELIVERY_ERROR_MESSAGES[error.code]
					: 'No se pudo registrar el envío.',
			);
		},
	});
};
