import {useQuery} from '@tanstack/react-query';
import {getDeliveriesAction} from '@/admin/actions/deliveries/get-deliveries.action';

export const useDeliveries = () =>
	useQuery({
		queryKey: ['deliveries'],
		queryFn: getDeliveriesAction,
	});
