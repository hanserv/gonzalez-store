import {DELIVERY_IMAGES_BUCKET} from '@/lib/storage';
import type {
	PublicDelivery,
	PublicDeliveryRow,
} from '@/shop/interfaces/delivery.interface';
import {supabase} from '@/supabase/supabase';

export const mapPublicDelivery = (
	row: PublicDeliveryRow,
): PublicDelivery => ({
	id: row.id,
	code: row.code,
	name: row.name,
	imageUrl: supabase.storage
		.from(DELIVERY_IMAGES_BUCKET)
		.getPublicUrl(row.image_path).data.publicUrl,
	isActive: row.is_active,
	shipmentsCount: row.shipments_count,
});
