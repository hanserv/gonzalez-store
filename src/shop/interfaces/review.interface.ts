import type {Tables} from '@/supabase/database.types';

// as it comes from Supabase
export type ReviewRow = Tables<'reviews'>;

export type ReviewDistribution = Record<1 | 2 | 3 | 4 | 5, number>;

// app model we are using
export interface Review {
	id: string;
	authorName: string;
	rating: number;
	comment: string | null;
	createdAt: string;
}

export interface ReviewStats {
	reviewCount: number;
	averageRating: number | null;
	distribution: ReviewDistribution;
}

// what the form sends; the action adds the browser identifier
export interface ReviewInput {
	authorName: string;
	rating: number;
	comment: string;
	website: string;
}

export interface ReviewCursor {
	createdAt: string;
	id: string;
}

export interface ReviewPage {
	reviews: Review[];
	nextCursor: ReviewCursor | null;
}
