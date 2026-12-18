import type {PostgrestError} from '@supabase/supabase-js';

export type DeliveryErrorCode =
	| 'not_found'
	| 'invalid_type'
	| 'too_large'
	| 'upload_failed'
	| 'delete_failed';

export class DeliveryError extends Error {
	readonly code: DeliveryErrorCode;

	constructor(code: DeliveryErrorCode) {
		super(code);
		this.name = 'DeliveryError';
		this.code = code;
	}
}

export const DELIVERY_ERROR_MESSAGES: Record<DeliveryErrorCode, string> = {
	not_found: 'El delivery no existe o no tienes permiso.',
	invalid_type: 'La foto debe ser JPG, PNG o WebP.',
	too_large: 'La foto es demasiado pesada. El máximo es de 2 MB.',
	upload_failed: 'No se pudo subir la foto. Inténtalo de nuevo.',
	delete_failed:
		'No se pudo eliminar la foto del delivery. Inténtalo de nuevo.',
};

// Traduce un error de Postgres a un error de negocio.
// Si no lo reconoce, devuelve el original sin tocarlo.
export const toDeliveryError = (error: PostgrestError): Error => {
	if (
		error.code === 'PGRST116' ||
		error.code === '42501' ||
		error.message === 'not_found'
	) {
		return new DeliveryError('not_found');
	}

	return error;
};
