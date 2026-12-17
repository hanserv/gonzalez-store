import {Check} from 'lucide-react';
import type {DeliveryMethod} from '@/shop/data/delivery-methods';

interface DeliveryMethodCardProps {
	method: DeliveryMethod;
}

export const DeliveryMethodCard = ({method}: DeliveryMethodCardProps) => {
	return (
		<article className='flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm'>
			<div className='relative'>
				<img
					src={method.image}
					alt=''
					loading='lazy'
					className='aspect-[4/3] w-full object-cover'
				/>
				<span className='absolute top-3 left-3 rounded-full bg-[#111418] px-3 py-1 text-xs font-semibold text-white'>
					{method.badge}
				</span>
			</div>

			<div className='flex flex-1 flex-col p-4'>
				<h3 className='border-l-4 border-gonzalez-red pl-3 text-lg leading-snug font-bold text-[#111418]'>
					{method.title}
				</h3>
				<p className='mt-3 text-sm leading-[1.6] text-[#6B7280]'>
					{method.description}
				</p>

				<ul className='mt-4 flex list-none flex-col gap-2'>
					{method.features.map((feature) => (
						<li
							key={feature}
							className='flex items-start gap-2 text-sm text-[#111418]'
						>
							<Check
								className='mt-[3px] size-4 shrink-0 text-[#111418]'
								aria-hidden='true'
							/>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>
		</article>
	);
};
