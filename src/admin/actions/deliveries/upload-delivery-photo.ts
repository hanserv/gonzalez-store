import {DeliveryError} from '@/admin/errors/delivery.error';
import {
	DELIVERY_IMAGE_MAX_BYTES,
	DELIVERY_IMAGE_MAX_SIDE,
} from '@/admin/mappers/delivery.mapper';
import {compressImageToWebp, getImageValidationError} from '@/lib/image';
import {DELIVERY_IMAGES_BUCKET} from '@/lib/storage';
import {supabase} from '@/supabase/supabase';

export const uploadDeliveryPhoto = async (file: File): Promise<string> => {
	const validationError = getImageValidationError(
		file,
		DELIVERY_IMAGE_MAX_BYTES,
	);

	if (validationError) throw new DeliveryError(validationError);

	let blob: Blob;

	try {
		blob = await compressImageToWebp(file, DELIVERY_IMAGE_MAX_SIDE);
	} catch {
		throw new DeliveryError('upload_failed');
	}

	const path = `${crypto.randomUUID()}.webp`;

	const {error} = await supabase.storage
		.from(DELIVERY_IMAGES_BUCKET)
		.upload(path, blob, {
			contentType: 'image/webp',
			cacheControl: '31536000',
			upsert: false,
		});

	if (error) throw new DeliveryError('upload_failed');

	return path;
};
