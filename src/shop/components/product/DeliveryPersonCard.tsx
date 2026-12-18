import type {DeliveryPerson} from '@/shop/data/delivery-methods';

interface DeliveryPersonCardProps {
	person: DeliveryPerson;
}

export const DeliveryPersonCard = ({person}: DeliveryPersonCardProps) => {
	return (
		<article className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
			<img
				src={person.image}
				alt={`${person.name}, delivery de Gonzalez Peña`}
				loading='lazy'
				className='aspect-[3/4] w-full object-cover object-top'
			/>

			<div className='flex flex-1 flex-col items-start p-3 md:p-4'>
				<h3 className='text-sm leading-snug font-bold text-[#111418] md:text-base'>
					{person.name}
				</h3>
				<div className='mt-2 flex flex-wrap items-center gap-2'>
					<span className='text-[10px] font-medium tracking-wide text-[#6B7280] uppercase md:text-[11px]'>
						Código
					</span>
					<span className='rounded-full bg-[#111418] px-2.5 py-1 text-[11px] font-semibold text-white md:text-xs'>
						{person.code}
					</span>
				</div>
			</div>
		</article>
	);
};
