import {useState} from 'react';
import {Truck, X} from 'lucide-react';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import {DeliveryMethodCard} from '@/shop/components/product/DeliveryMethodCard';
import {DeliveryPersonCard} from '@/shop/components/product/DeliveryPersonCard';
import {DeliveryPersonCardSkeleton} from '@/shop/components/product/DeliveryPersonCardSkeleton';
import {Reveal} from '@/shop/components/Reveal';
import {
	deliveryImages,
	deliveryMethods,
} from '@/shop/data/delivery-methods';
import {usePublicDeliveries} from '@/shop/hooks/deliveries/usePublicDeliveries';

const DELIVERY_SKELETON_COUNT = 3;

export const DeliveryMethodsDialog = () => {
	const [open, setOpen] = useState(false);
	const {
		data: deliveries = [],
		isLoading: isLoadingDeliveries,
		isError: isDeliveriesError,
	} = usePublicDeliveries(open);

	const showDeliveries =
		isLoadingDeliveries || (!isDeliveriesError && deliveries.length > 0);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger
				render={
					<button
						type='button'
						className='flex h-full w-full cursor-pointer items-center gap-2 rounded-2xl border border-gonzalez-golden bg-[#F7F8FA] px-3 py-2 text-left transition-colors hover:bg-[#F1F3F5] focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:ring-offset-2 focus-visible:outline-none'
					>
						<Truck className='size-4 shrink-0 text-[#6B7280]' />
						<span className='flex flex-col'>
							<span className='text-xs font-medium text-[#111418]'>
								Envío disponible
							</span>
							<span className='text-[11px] text-[#6B7280]'>
								Rápido y seguro
							</span>
						</span>
					</button>
				}
			/>

			<DialogContent
				showCloseButton={false}
				className='flex h-dvh max-w-none flex-col gap-0 overflow-hidden rounded-none bg-white p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:max-w-none'
			>
				<DialogClose
					render={
						<button
							type='button'
							aria-label='Cerrar'
							className='absolute top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-10 flex size-11 cursor-pointer items-center justify-center rounded-full text-[#111418] transition-colors hover:text-[#6B7280] focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:ring-offset-2 focus-visible:outline-none'
						>
							<X className='size-5' />
						</button>
					}
				/>

				<div className='min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain'>
					<div className='mx-auto max-w-6xl'>
						<header className='relative mx-4 mt-4 overflow-hidden rounded-2xl border border-[#E5E7EB] md:mx-6 md:mt-6 md:h-[280px] lg:mx-8 lg:mt-8 lg:h-[320px]'>
							<img
								src={deliveryImages.banner}
								alt=''
								className='aspect-video w-full object-cover object-right md:absolute md:inset-0 md:aspect-auto md:h-full'
							/>
							<div
								aria-hidden='true'
								className='hidden md:absolute md:inset-0 md:block md:bg-linear-to-r md:from-white md:from-0% md:via-white md:via-25% md:to-transparent md:to-65%'
							/>
							<div className='md:relative md:flex md:h-full md:items-center md:px-6 lg:px-8'>
								<div className='px-4 py-5 md:max-w-[380px] md:p-0'>
									<DialogTitle className='text-[30px] leading-[1.05] font-extrabold text-[#111418] md:text-[48px]'>
										Métodos de entrega
									</DialogTitle>
									<DialogDescription className='mt-3 text-sm text-[#6B7280] md:text-base'>
										Conoce nuestras opciones de entrega y selecciona
										la modalidad que mejor se adapte a ti.
									</DialogDescription>
									<div
										aria-hidden='true'
										className='mt-4 h-[3px] w-12 bg-gonzalez-red'
									/>
								</div>
							</div>
						</header>

						<div className='mx-4 mt-6 mb-4 md:mx-6 md:mt-8 md:mb-6 lg:mx-8 lg:mb-8'>
							<Reveal>
								<section className='rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm md:p-5'>
									<h2 className='border-l-4 border-gonzalez-red pl-3 text-lg font-bold text-[#111418] md:text-xl'>
										Gonzalez Peña, más cerca de ti
									</h2>
									<p className='mt-2 text-sm leading-[1.6] text-[#6B7280]'>
										Coordinamos tu entrega para que recibas tu
										pedido de forma segura y conveniente.
									</p>
									<div className='mt-4 overflow-x-auto'>
										<img
											src={deliveryImages.map}
											alt='Mapa de estaciones de entrega en Santo Domingo'
											loading='lazy'
											className='h-auto w-full min-w-[640px] rounded-xl md:min-w-0'
										/>
									</div>
								</section>
							</Reveal>

							<div className='mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-3 lg:gap-5'>
								{deliveryMethods.map((method, index) => (
									<Reveal
										key={method.id}
										delay={index * 100}
										className='h-full'
									>
										<DeliveryMethodCard method={method} />
									</Reveal>
								))}
							</div>

							{showDeliveries && (
								<section className='mt-6 rounded-2xl border border-[#E5E7EB] bg-gray-50 px-4 py-8 md:mt-8 md:px-6 md:py-10'>
									<Reveal>
										<h2 className='text-center text-2xl font-bold text-[#111418] md:text-3xl'>
											Conoce a quien te entrega
										</h2>
										<div
											aria-hidden='true'
											className='mx-auto mt-4 h-[3px] w-12 bg-gonzalez-red'
										/>
										<p className='mx-auto mt-4 max-w-xl text-center text-sm leading-[1.6] text-[#6B7280] md:text-base'>
											Las personas que hacen posible que tu pedido
											llegue seguro.
										</p>
									</Reveal>

									<div className='mt-6 flex flex-wrap justify-center gap-4'>
										{isLoadingDeliveries
											? Array.from({
													length: DELIVERY_SKELETON_COUNT,
												}).map((_, index) => (
													<div
														key={index}
														className='w-full max-w-[220px] md:max-w-[240px]'
													>
														<DeliveryPersonCardSkeleton />
													</div>
												))
											: deliveries.map((person, index) => (
													<Reveal
														key={person.id}
														delay={index * 100}
														className='w-full max-w-[220px] md:max-w-[240px]'
													>
														<DeliveryPersonCard person={person} />
													</Reveal>
												))}
									</div>
								</section>
							)}
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};
