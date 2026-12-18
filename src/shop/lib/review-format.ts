const averageFormatter = new Intl.NumberFormat('es-DO', {
	minimumFractionDigits: 1,
	maximumFractionDigits: 1,
});

const ratingLabelFormatter = new Intl.NumberFormat('es-DO', {
	maximumFractionDigits: 1,
});

const countFormatter = new Intl.NumberFormat('es-DO');

const relativeFormatter = new Intl.RelativeTimeFormat('es', {numeric: 'auto'});

const SECOND_MS = 1_000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const MONTH_MS = 30 * DAY_MS;
const YEAR_MS = 365 * DAY_MS;

export const formatAverageRating = (value: number) => averageFormatter.format(value);

export const formatRatingValue = (value: number) => ratingLabelFormatter.format(value);

export const formatReviewCount = (count: number) =>
	`${countFormatter.format(count)} ${count === 1 ? 'reseña' : 'reseñas'}`;

export const formatRelativeDate = (isoDate: string): string => {
	const timestamp = new Date(isoDate).getTime();
	if (Number.isNaN(timestamp)) return '';

	const difference = timestamp - Date.now();
	const absolute = Math.abs(difference);

	if (absolute < MINUTE_MS) {
		return relativeFormatter.format(Math.round(difference / SECOND_MS), 'second');
	}
	if (absolute < HOUR_MS) {
		return relativeFormatter.format(Math.round(difference / MINUTE_MS), 'minute');
	}
	if (absolute < DAY_MS) {
		return relativeFormatter.format(Math.round(difference / HOUR_MS), 'hour');
	}
	if (absolute < MONTH_MS) {
		return relativeFormatter.format(Math.round(difference / DAY_MS), 'day');
	}
	if (absolute < YEAR_MS) {
		return relativeFormatter.format(Math.round(difference / MONTH_MS), 'month');
	}

	return relativeFormatter.format(Math.round(difference / YEAR_MS), 'year');
};
