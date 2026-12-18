import type {Database} from '@/supabase/database.types';
import type {
	Review,
	ReviewInput,
	ReviewRow,
	ReviewStats,
} from '@/shop/interfaces/review.interface';

type ReviewStatsRow =
	Database['public']['Functions']['get_review_stats']['Returns'][number];

export type SubmitReviewArgs =
	Database['public']['Functions']['submit_review']['Args'];

const collapseWhitespace = (value: string) => value.trim().replace(/\s+/g, ' ');

export const mapReview = (row: ReviewRow): Review => ({
	id: row.id,
	authorName: row.author_name,
	rating: row.rating,
	comment: row.comment,
	createdAt: row.created_at,
});

export const mapReviewStats = (row: ReviewStatsRow): ReviewStats => {
	const average = row.average_rating as number | null;

	return {
		reviewCount: Number(row.review_count),
		averageRating: average === null ? null : Number(average),
		distribution: {
			1: Number(row.count_1),
			2: Number(row.count_2),
			3: Number(row.count_3),
			4: Number(row.count_4),
			5: Number(row.count_5),
		},
	};
};

// Builds the arguments for submit_review. The browser identifier is added by the action.
export const prepareReviewForSubmit = (
	input: ReviewInput,
	clientId: string,
): SubmitReviewArgs => {
	const name = collapseWhitespace(input.authorName);
	const comment = collapseWhitespace(input.comment);
	const website = collapseWhitespace(input.website);

	return {
		p_author_name: name,
		p_rating: input.rating,
		p_client_id: clientId,
		...(comment ? {p_comment: comment} : {}),
		...(website ? {p_website: website} : {}),
	};
};
