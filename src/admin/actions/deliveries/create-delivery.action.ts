import {DeliveryError, toDeliveryError} from '@/admin/errors/delivery.error';
import type {
	Delivery,
	DeliveryInput,
} from '@/admin/interfaces/delivery.interface';
import {
	mapDelivery,
	prepareDeliveryForSave,
} from '@/admin/mappers/delivery.mapper';
import {DELIVERY_IMAGES_BUCKET, removeStorageFile} from '@/lib/storage';
import {supabase} from '@/supabase/supabase';
import {uploadDeliveryPhoto} from './upload-delivery-photo';

export const createDeliveryAction = async (
	input: DeliveryInput,
): Promise<Delivery> => {
	if (!input.photo) throw new DeliveryError('upload_failed');

	const imagePath = await uploadDeliveryPhoto(input.photo);

	const {data, error} = await supabase
		.from('deliveries')
		.insert({
			...prepareDeliveryForSave(input),
			image_path: imagePath,
			is_active: true,
		})
		.select()
		.single();

	if (error) {
		await removeStorageFile(DELIVERY_IMAGES_BUCKET, imagePath);
		throw toDeliveryError(error);
	}

	return mapDelivery(data);
};
