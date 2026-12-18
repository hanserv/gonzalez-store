import {useQuery} from '@tanstack/react-query';
import {getReviewStatsAction} from '@/shop/actions/reviews/get-review-stats.action';

export const useReviewStats = () =>
	useQuery({
		queryKey: ['reviews', 'stats'],
		queryFn: getReviewStatsAction,
	});
