import type {
	Delivery,
	DeliveryInput,
	DeliveryRow,
} from '@/admin/interfaces/delivery.interface';
import {DELIVERY_IMAGES_BUCKET} from '@/lib/storage';
import {supabase} from '@/supabase/supabase';

export const DELIVERY_IMAGE_MAX_BYTES = 2 * 1024 * 1024;
export const DELIVERY_IMAGE_MAX_SIDE = 900;

export const buildDeliveryImageUrl = (path: string) =>
	supabase.storage.from(DELIVERY_IMAGES_BUCKET).getPublicUrl(path).data
		.publicUrl;

export const mapDelivery = (row: DeliveryRow): Delivery => ({
	id: row.id,
	code: row.code,
	name: row.name,
	imagePath: row.image_path,
	imageUrl: buildDeliveryImageUrl(row.image_path),
	isActive: row.is_active,
	shipmentsCount: row.shipments_count,
	createdAt: row.created_at,
});

// payload for insert/update
export const prepareDeliveryForSave = (input: DeliveryInput) => ({
	name: input.name.trim().replace(/\s+/g, ' '),
	shipments_count: input.shipmentsCount,
});
