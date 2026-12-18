import {DeliveryError, toDeliveryError} from '@/admin/errors/delivery.error';
import {DELIVERY_IMAGES_BUCKET, removeStorageFile} from '@/lib/storage';
import {supabase} from '@/supabase/supabase';

export const deleteDeliveryAction = async (id: string): Promise<void> => {
	const {data: delivery, error: fetchError} = await supabase
		.from('deliveries')
		.select('image_path')
		.eq('id', id)
		.single();

	if (fetchError) throw toDeliveryError(fetchError);

	const removedPhoto = await removeStorageFile(
		DELIVERY_IMAGES_BUCKET,
		delivery.image_path,
	);

	if (!removedPhoto) throw new DeliveryError('delete_failed');

	const {data, error} = await supabase
		.from('deliveries')
		.delete()
		.eq('id', id)
		.select('id');

	if (error) throw toDeliveryError(error);

	if (data.length === 0) throw new DeliveryError('not_found');
};
