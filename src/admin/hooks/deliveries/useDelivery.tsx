import {useQuery} from '@tanstack/react-query';
import {getDeliveryByIdAction} from '@/admin/actions/deliveries/get-delivery-by-id.action';

export const useDelivery = (id: string) =>
	useQuery({
		queryKey: ['deliveries', id],
		queryFn: () => getDeliveryByIdAction(id),
		retry: false,
	});
