import {z} from 'zod';

export const reviewSchema = z.object({
	authorName: z
		.string()
		.trim()
		.min(2, 'El nombre debe tener al menos 2 caracteres')
		.max(40, 'El nombre no puede superar 40 caracteres'),
	rating: z
		.number()
		.int('Selecciona una calificación')
		.min(1, 'Selecciona una calificación')
		.max(5, 'La calificación debe estar entre 1 y 5'),
	comment: z
		.string()
		.trim()
		.max(500, 'El comentario no puede superar los 500 caracteres'),
	website: z.string(),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
