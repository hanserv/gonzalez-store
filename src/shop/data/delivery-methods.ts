export type DeliveryMethod = {
	id: string;
	badge: string;
	title: string;
	description: string;
	features: string[];
	image: string;
};

export type DeliveryPerson = {
	id: string;
	name: string;
	code: string;
	image: string;
};

export const deliveryImages = {
	banner: '/delivery/metodos-de-envio.webp',
	map: '/delivery/map.webp',
} as const;

export const deliveryMethods: DeliveryMethod[] = [
	{
		id: 'metro-teleferico',
		badge: 'Gratis',
		title: 'Entrega en estaciones',
		description:
			'Recoge tu pedido en una estación habilitada del Metro o Teleférico, sin costo de envío.',
		features: [
			'Estaciones del Metro y Teleférico',
			'Sin costo adicional',
			'Coordinación previa',
		],
		image: '/delivery/estaciones.webp',
	},
	{
		id: 'punto-encuentro',
		badge: 'Tarifa accesible',
		title: 'Punto de encuentro',
		description:
			'Recibe tu pedido en un lugar público, cómodo y seguro, previamente acordado.',
		features: [
			'Ubicación de tu preferencia',
			'Entrega segura',
			'Coordinación previa',
		],
		image: '/delivery/punto-encuentro.webp',
	},
	{
		id: 'puerta-de-tu-casa',
		badge: 'Mayor comodidad',
		title: 'Entrega a domicilio',
		description:
			'Recibe tu compra directamente en la dirección que nos proporciones.',
		features: [
			'Envío a tu dirección',
			'Servicio seguro',
			'Atención personalizada',
		],
		image: '/delivery/mayor-comodidad.webp',
	},
];

export const deliveryPeople: DeliveryPerson[] = [
	{
		id: 'samuel-gonzalez',
		name: 'Samuel Gonzalez',
		code: 'GZ-M01',
		image: '/delivery/gz-m01.webp',
	},
];
