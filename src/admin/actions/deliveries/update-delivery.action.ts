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

interface UpdateDeliveryParams {
	id: string;
	input: DeliveryInput;
}

export const updateDeliveryAction = async ({
	id,
	input,
}: UpdateDeliveryParams): Promise<Delivery> => {
	if (!input.photo) {
		const {data, error} = await supabase
			.from('deliveries')
			.update(prepareDeliveryForSave(input))
			.eq('id', id)
			.select()
			.single();

		if (error) throw toDeliveryError(error);

		return mapDelivery(data);
	}

	const {data: currentDelivery, error: currentError} = await supabase
		.from('deliveries')
		.select('image_path')
		.eq('id', id)
		.single();

	if (currentError) throw toDeliveryError(currentError);

	const newImagePath = await uploadDeliveryPhoto(input.photo);

	const {data, error} = await supabase
		.from('deliveries')
		.update({
			...prepareDeliveryForSave(input),
			image_path: newImagePath,
		})
		.eq('id', id)
		.select()
		.single();

	if (error) {
		await removeStorageFile(DELIVERY_IMAGES_BUCKET, newImagePath);
		throw toDeliveryError(error);
	}

	const removedOldPhoto = await removeStorageFile(
		DELIVERY_IMAGES_BUCKET,
		currentDelivery.image_path,
	);

	if (!removedOldPhoto) throw new DeliveryError('delete_failed');

	return mapDelivery(data);
};
