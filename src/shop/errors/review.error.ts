import type {PostgrestError} from '@supabase/supabase-js';

export type ReviewErrorCode =
	| 'profanity'
	| 'already_reviewed'
	| 'rate_limited'
	| 'contains_link'
	| 'invalid_input'
	| 'admin_cannot_review'
	| 'not_found';

export class ReviewError extends Error {
	readonly code: ReviewErrorCode;

	constructor(code: ReviewErrorCode) {
		super(code);
		this.name = 'ReviewError';
		this.code = code;
	}
}

export const REVIEW_ERROR_MESSAGES: Record<ReviewErrorCode, string> = {
	profanity:
		'No es posible publicar tu reseña porque contiene palabras no permitidas. Edítala e inténtalo de nuevo.',
	already_reviewed: 'Ya enviaste una reseña desde este navegador. ¡Gracias por tu opinión!',
	rate_limited: 'Se han enviado muchas reseñas en poco tiempo. Inténtalo más tarde.',
	contains_link:
		'Las reseñas no pueden incluir enlaces, correos ni números de teléfono.',
	invalid_input:
		'Revisa los datos: el nombre debe tener entre 2 y 40 caracteres y el comentario, máximo 500.',
	admin_cannot_review: 'Las cuentas de administrador no pueden publicar reseñas.',
	not_found: 'La reseña no existe o no tienes permiso para eliminarla.',
};

const EXCEPTION_CODES: ReviewErrorCode[] = [
	'invalid_input',
	'contains_link',
	'profanity',
	'already_reviewed',
	'rate_limited',
];

// Translates a Postgres error to a business error.
// If it is not recognized, returns the original untouched.
export const toReviewError = (error: PostgrestError): Error => {
	if (error.code === '42501') return new ReviewError('admin_cannot_review');

	if (
		error.code === '23505' &&
		error.message.includes('review_clients_client_id_key')
	) {
		return new ReviewError('already_reviewed');
	}

	const message = error.message.trim();

	if (EXCEPTION_CODES.includes(message as ReviewErrorCode)) {
		return new ReviewError(message as ReviewErrorCode);
	}

	return error;
};
