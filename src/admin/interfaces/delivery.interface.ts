import type {Tables} from '@/supabase/database.types';

// as it comes from Supabase
export type DeliveryRow = Tables<'deliveries'>;

// app model we are using
export interface Delivery {
	id: string;
	code: string;
	name: string;
	imagePath: string;
	imageUrl: string;
	isActive: boolean;
	shipmentsCount: number;
	createdAt: string; // ISO 8601
}

// what we use for creating and updating
export interface DeliveryInput {
	name: string;
	shipmentsCount: number;
	photo: File | null;
}
