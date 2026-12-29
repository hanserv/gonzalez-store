import {Info} from 'lucide-react';

export const PaymentInfoNotice = () => {
	return (
		<section
			aria-labelledby='cart-payment-info-title'
			className='rounded-xl border border-neutral-200 bg-neutral-50 p-3'
		>
			<h3
				id='cart-payment-info-title'
				className='flex items-center gap-2 text-sm font-semibold text-neutral-900'
			>
				<Info className='size-4 shrink-0 text-neutral-500' aria-hidden='true' />
				Formas de pago
			</h3>
			<p className='mt-1.5 text-xs leading-relaxed text-neutral-600'>
				Aceptamos efectivo, transferencia bancaria y pago contra entrega. No
				se realiza ningún cobro en la página; coordinamos el pago por
				WhatsApp.
			</p>
		</section>
	);
};
