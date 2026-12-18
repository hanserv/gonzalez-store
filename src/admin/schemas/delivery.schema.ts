import {z} from 'zod';

const normalizeName = (value: string) => value.trim().replace(/\s+/g, ' ');

export const deliverySchema = z.object({
	name: z
		.string()
		.transform(normalizeName)
		.pipe(
			z
				.string()
				.min(2, 'El nombre debe tener al menos 2 caracteres')
				.max(60, 'El nombre no puede superar 60 caracteres'),
		),
	shipmentsCount: z.coerce
		.number({error: 'Los envíos realizados deben ser un número entero'})
		.int('Los envíos realizados deben ser un número entero')
		.min(0, 'Los envíos realizados no pueden ser negativos'),
});

export type DeliveryFormValues = z.infer<typeof deliverySchema>;
export type DeliveryFormInput = z.input<typeof deliverySchema>;
