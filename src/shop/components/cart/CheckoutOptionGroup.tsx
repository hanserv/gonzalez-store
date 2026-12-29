import type {Ref} from 'react';
import {cn} from '@/lib/utils';
import type {CheckoutOption} from '@/shop/data/checkout-options';

interface CheckoutOptionGroupProps<TId extends string> {
	ref?: Ref<HTMLFieldSetElement>;
	name: string;
	legend: string;
	options: readonly CheckoutOption<TId>[];
	value: TId | null;
	error: string | null;
	onChange: (value: TId) => void;
}

export const CheckoutOptionGroup = <TId extends string,>({
	ref,
	name,
	legend,
	options,
	value,
	error,
	onChange,
}: CheckoutOptionGroupProps<TId>) => {
	const errorId = `${name}-error`;

	return (
		<fieldset
			ref={ref}
			aria-describedby={error ? errorId : undefined}
			aria-invalid={error ? true : undefined}
			className='min-w-0'
		>
			<legend className='text-sm font-semibold text-neutral-900'>
				{legend}
			</legend>
			<div className='mt-2 flex flex-col gap-2'>
				{options.map((option) => {
					const optionId = `${name}-${option.id}`;
					const isSelected = value === option.id;

					return (
						<label
							key={option.id}
							htmlFor={optionId}
							className={cn(
								'flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors',
								isSelected
									? 'border-neutral-900 bg-neutral-50'
									: 'border-neutral-200 hover:bg-neutral-50',
								error &&
									!isSelected &&
									'border-destructive/40 hover:bg-white',
							)}
						>
							<input
								id={optionId}
								type='radio'
								name={name}
								value={option.id}
								checked={isSelected}
								onChange={() => onChange(option.id)}
								aria-describedby={error ? errorId : undefined}
								aria-invalid={error ? true : undefined}
								className='mt-0.5 size-4 shrink-0 cursor-pointer accent-neutral-900 focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:ring-offset-2 focus-visible:outline-none'
							/>
							<span className='min-w-0'>
								<span className='block text-sm text-neutral-900'>
									{option.label}
								</span>
								{option.hint && (
									<span className='mt-0.5 block text-xs text-neutral-500'>
										{option.hint}
									</span>
								)}
							</span>
						</label>
					);
				})}
			</div>
			{error && (
				<p
					id={errorId}
					role='alert'
					className='mt-2 text-xs text-destructive'
				>
					{error}
				</p>
			)}
		</fieldset>
	);
};
