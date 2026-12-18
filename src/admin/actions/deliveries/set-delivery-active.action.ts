import {DeliveryError, toDeliveryError} from '@/admin/errors/delivery.error';
import {supabase} from '@/supabase/supabase';

interface SetDeliveryActiveParams {
	id: string;
	isActive: boolean;
}

export const setDeliveryActiveAction = async ({
	id,
	isActive,
}: SetDeliveryActiveParams): Promise<void> => {
	const {data, error} = await supabase
		.from('deliveries')
		.update({is_active: isActive})
		.eq('id', id)
		.select('id');

	if (error) throw toDeliveryError(error);

	if (data.length === 0) throw new DeliveryError('not_found');
};
