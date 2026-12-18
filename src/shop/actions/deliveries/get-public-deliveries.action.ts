import type {PublicDelivery} from '@/shop/interfaces/delivery.interface';
import {mapPublicDelivery} from '@/shop/mappers/delivery.mapper';
import {supabase} from '@/supabase/supabase';

export const getPublicDeliveriesAction = async (): Promise<
	PublicDelivery[]
> => {
	const {data, error} = await supabase
		.from('deliveries')
		.select('id, code, name, image_path, is_active, shipments_count')
		.order('is_active', {ascending: false})
		.order('created_at', {ascending: true});

	if (error) throw error;

	return data.map(mapPublicDelivery);
};
