import {useState} from 'react';
import type {PublicDelivery} from '@/shop/interfaces/delivery.interface';

interface DeliveryPersonCardProps {
	person: PublicDelivery;
}

export const DeliveryPersonCard = ({person}: DeliveryPersonCardProps) => {
	const [hasImageError, setHasImageError] = useState(false);

	return (
		<article className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
			<div className='relative'>
				{hasImageError ? (
					<div className='flex aspect-[3/4] w-full items-center justify-center bg-muted text-3xl font-bold text-muted-foreground'>
						{person.name.slice(0, 1).toUpperCase()}
					</div>
				) : (
					<img
						src={person.imageUrl}
						alt={`${person.name}, delivery de Gonzalez Peña`}
						loading='lazy'
						width={240}
						height={320}
						onError={() => setHasImageError(true)}
						className='aspect-[3/4] w-full object-cover object-top'
					/>
				)}
				<span
					className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white ${
						person.isActive ? 'bg-emerald-600' : 'bg-gray-500'
					}`}
				>
					{person.isActive ? 'Activo' : 'Inactivo'}
				</span>
			</div>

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
				{person.shipmentsCount > 0 && (
					<p className='mt-1.5 text-[11px] text-[#6B7280] md:text-xs'>
						{person.shipmentsCount === 1
							? '1 envío realizado'
							: `${person.shipmentsCount} envíos realizados`}
					</p>
				)}
			</div>
		</article>
	);
};
