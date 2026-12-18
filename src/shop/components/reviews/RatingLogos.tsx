import {useRef, useState} from 'react';
import type {KeyboardEvent} from 'react';
import {cn} from '@/lib/utils';
import {formatRatingValue} from '@/shop/lib/review-format';

const RATING_LOGO_SRC = '/gonzalez-logo.png';
const RATING_VALUES = [1, 2, 3, 4, 5] as const;

type RatingValue = (typeof RATING_VALUES)[number];

const isRatingValue = (value: number): value is RatingValue =>
	RATING_VALUES.includes(value as RatingValue);

const clampFill = (value: number) => Math.min(1, Math.max(0, value));

interface RatingLogoMarkProps {
	fill: number;
	className?: string;
}

// A single logo. The colored copy is clipped horizontally for partial fills.
const RatingLogoMark = ({fill, className}: RatingLogoMarkProps) => {
	const normalizedFill = clampFill(fill);

	return (
		<span
			aria-hidden='true'
			className={cn('relative inline-flex shrink-0 select-none', className)}
		>
			<img
				src={RATING_LOGO_SRC}
				alt=''
				draggable={false}
				className='h-full w-auto opacity-30 grayscale'
			/>
			{normalizedFill > 0 && (
				<img
					src={RATING_LOGO_SRC}
					alt=''
					draggable={false}
					className='pointer-events-none absolute top-0 left-0 h-full w-auto'
					style={{clipPath: `inset(0 ${(1 - normalizedFill) * 100}% 0 0)`}}
				/>
			)}
		</span>
	);
};

interface RatingLogosProps {
	rating: number;
	className?: string;
	logoClassName?: string;
}

export const RatingLogos = ({
	rating,
	className,
	logoClassName = 'h-5',
}: RatingLogosProps) => (
	<span
		role='img'
		aria-label={`Calificación ${formatRatingValue(rating)} de 5`}
		className={cn('inline-flex items-center gap-0.5', className)}
	>
		{RATING_VALUES.map((value) => (
			<RatingLogoMark
				key={value}
				fill={rating - (value - 1)}
				className={logoClassName}
			/>
		))}
	</span>
);

interface RatingLogosInputProps {
	value: number;
	onChange: (value: number) => void;
	disabled?: boolean;
	invalid?: boolean;
	className?: string;
	logoClassName?: string;
	'aria-labelledby'?: string;
	'aria-describedby'?: string;
}

export const RatingLogosInput = ({
	value,
	onChange,
	disabled = false,
	invalid = false,
	className,
	logoClassName = 'h-8',
	'aria-labelledby': ariaLabelledBy,
	'aria-describedby': ariaDescribedBy,
}: RatingLogosInputProps) => {
	const [preview, setPreview] = useState<number | null>(null);
	const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

	const selectedValue = isRatingValue(value) ? value : 0;
	const filledValue = preview ?? selectedValue;
	const focusableValue = selectedValue > 0 ? selectedValue : 1;

	const handleKeyDown = (
		event: KeyboardEvent<HTMLButtonElement>,
		current: number,
	) => {
		if (disabled) return;

		let next: number | null = null;

		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			next = current === 5 ? 1 : current + 1;
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			next = current === 1 ? 5 : current - 1;
		} else if (event.key === 'Home') {
			next = 1;
		} else if (event.key === 'End') {
			next = 5;
		}

		if (next === null) return;

		event.preventDefault();
		onChange(next);
		buttonsRef.current[next - 1]?.focus();
	};

	return (
		<div
			role='radiogroup'
			aria-labelledby={ariaLabelledBy}
			aria-describedby={ariaDescribedBy}
			aria-invalid={invalid || undefined}
			aria-disabled={disabled || undefined}
			className={cn('inline-flex items-center gap-1', className)}
		>
			{RATING_VALUES.map((ratingValue) => {
				const isSelected = selectedValue === ratingValue;
				const isPreviewed = filledValue === ratingValue;

				return (
					<button
						key={ratingValue}
						ref={(element) => {
							buttonsRef.current[ratingValue - 1] = element;
						}}
						type='button'
						role='radio'
						aria-checked={isSelected}
						aria-label={`${ratingValue} de 5`}
						tabIndex={disabled ? -1 : ratingValue === focusableValue ? 0 : -1}
						disabled={disabled}
						onClick={() => onChange(ratingValue)}
						onKeyDown={(event) => handleKeyDown(event, ratingValue)}
						onMouseEnter={() => setPreview(ratingValue)}
						onMouseLeave={() => setPreview(null)}
						onFocus={() => setPreview(ratingValue)}
						onBlur={() => setPreview(null)}
						className={cn(
							'inline-flex cursor-pointer items-center rounded-md p-1 transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-gonzalez-golden focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100',
							isPreviewed && 'scale-105',
						)}
					>
						<RatingLogoMark
							fill={filledValue >= ratingValue ? 1 : 0}
							className={logoClassName}
						/>
					</button>
				);
			})}
		</div>
	);
};
