import {deliveryMethods} from '@/shop/data/delivery-methods';

export type DeliveryOptionId =
	| 'metro-teleferico'
	| 'punto-encuentro'
	| 'puerta-de-tu-casa'
	| 'unsure';

export interface CheckoutOption<TId extends string> {
	id: TId;
	label: string;
	hint?: string;
}

const UNSURE_LABEL = 'Aún no estoy seguro';
const UNSURE_HINT = 'Lo conversamos por WhatsApp';

const getDeliveryTitle = (id: string) => {
	const method = deliveryMethods.find((entry) => entry.id === id);

	if (!method) {
		throw new Error(`Unknown delivery method: ${id}`);
	}

	return method.title;
};

export const deliveryOptions: CheckoutOption<DeliveryOptionId>[] = [
	{id: 'metro-teleferico', label: 'Entrega en estación del metro'},
	{id: 'punto-encuentro', label: 'Entrega en punto de encuentro'},
	{id: 'puerta-de-tu-casa', label: getDeliveryTitle('puerta-de-tu-casa')},
	{id: 'unsure', label: UNSURE_LABEL, hint: UNSURE_HINT},
];

export const getCheckoutOptionLabel = <TId extends string>(
	options: readonly CheckoutOption<TId>[],
	id: TId,
) => options.find((option) => option.id === id)?.label ?? id;
