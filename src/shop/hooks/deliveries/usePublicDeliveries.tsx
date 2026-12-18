import {useQuery} from '@tanstack/react-query';
import {getPublicDeliveriesAction} from '@/shop/actions/deliveries/get-public-deliveries.action';

export const usePublicDeliveries = (enabled: boolean) =>
	useQuery({
		queryKey: ['deliveries', 'public'],
		queryFn: getPublicDeliveriesAction,
		enabled,
		staleTime: 5 * 60 * 1000,
	});
