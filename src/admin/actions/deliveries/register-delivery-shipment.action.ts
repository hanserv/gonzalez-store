import {toDeliveryError} from '@/admin/errors/delivery.error';
import {supabase} from '@/supabase/supabase';

export const registerDeliveryShipmentAction = async (
	id: string,
): Promise<number> => {
	const {data, error} = await supabase.rpc('register_delivery_shipment', {
		p_delivery_id: id,
	});

	if (error) throw toDeliveryError(error);

	return data;
};
