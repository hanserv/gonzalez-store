import type {Delivery} from '@/admin/interfaces/delivery.interface';
import {mapDelivery} from '@/admin/mappers/delivery.mapper';
import {supabase} from '@/supabase/supabase';

export const getDeliveriesAction = async (): Promise<Delivery[]> => {
	const {data, error} = await supabase
		.from('deliveries')
		.select('*')
		.order('created_at', {ascending: true});

	if (error) throw error;

	return data.map(mapDelivery);
};
