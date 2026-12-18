import {toDeliveryError} from '@/admin/errors/delivery.error';
import type {Delivery} from '@/admin/interfaces/delivery.interface';
import {mapDelivery} from '@/admin/mappers/delivery.mapper';
import {supabase} from '@/supabase/supabase';

export const getDeliveryByIdAction = async (id: string): Promise<Delivery> => {
	const {data, error} = await supabase
		.from('deliveries')
		.select('*')
		.eq('id', id)
		.single();

	if (error) throw toDeliveryError(error);

	return mapDelivery(data);
};
