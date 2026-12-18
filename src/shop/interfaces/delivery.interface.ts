import type {Tables} from '@/supabase/database.types';

// public columns the shop is allowed to read
export type PublicDeliveryRow = Pick<
	Tables<'deliveries'>,
	'id' | 'code' | 'name' | 'image_path' | 'is_active' | 'shipments_count'
>;

// app model for the shop
export interface PublicDelivery {
	id: string;
	code: string;
	name: string;
	imageUrl: string;
	isActive: boolean;
	shipmentsCount: number;
}
