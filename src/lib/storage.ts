import {supabase} from '@/supabase/supabase';

export const DELIVERY_IMAGES_BUCKET = 'delivery-images';

export const removeStorageFile = async (
	bucket: string,
	path: string,
): Promise<boolean> => {
	const {data: removedFiles, error: removeError} = await supabase.storage
		.from(bucket)
		.remove([path]);

	if (removeError) return false;

	if (removedFiles && removedFiles.length > 0) return true;

	// Storage returns an empty list without an error when the file does not
	// exist or when RLS blocks the delete. Listing the folder tells them apart.
	const slashIndex = path.lastIndexOf('/');
	const folder = slashIndex === -1 ? '' : path.slice(0, slashIndex);
	const fileName = slashIndex === -1 ? path : path.slice(slashIndex + 1);

	const {data: remainingFiles, error: listError} = await supabase.storage
		.from(bucket)
		.list(folder, {search: fileName});

	if (listError) return false;

	return !(remainingFiles ?? []).some((file) => file.name === fileName);
};
