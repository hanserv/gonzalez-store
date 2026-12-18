import {useMutation, useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {createDeliveryAction} from '@/admin/actions/deliveries/create-delivery.action';
import {updateDeliveryAction} from '@/admin/actions/deliveries/update-delivery.action';
import {
	DELIVERY_ERROR_MESSAGES,
	DeliveryError,
} from '@/admin/errors/delivery.error';
import type {DeliveryInput} from '@/admin/interfaces/delivery.interface';

interface DeliveryMutationVariables {
	id?: string;
	input: DeliveryInput;
}

export const useDeliveryMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({id, input}: DeliveryMutationVariables) =>
			id
				? updateDeliveryAction({id, input})
				: createDeliveryAction(input),
		onSuccess: (_delivery, variables) => {
			queryClient.invalidateQueries({queryKey: ['deliveries']});
			toast.success(
				variables.id
					? 'Delivery actualizado correctamente.'
					: 'Delivery creado correctamente.',
			);
		},
		onError: (error) => {
			toast.error(
				error instanceof DeliveryError
					? DELIVERY_ERROR_MESSAGES[error.code]
					: 'No se pudo guardar el delivery.',
			);
		},
	});
};
