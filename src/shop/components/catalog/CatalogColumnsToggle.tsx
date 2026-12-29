import {Columns2, RectangleVertical} from 'lucide-react';
import {cn} from '@/lib/utils';
import type {CatalogColumns} from './catalog-columns';

interface CatalogColumnsToggleProps {
	value: CatalogColumns;
	onChange: (columns: CatalogColumns) => void;
}

const COLUMN_OPTIONS: Array<{
	value: CatalogColumns;
	label: string;
	icon: typeof Columns2;
}> = [
	{value: 1, label: 'Ver en 1 columna', icon: RectangleVertical},
	{value: 2, label: 'Ver en 2 columnas', icon: Columns2},
];

export const CatalogColumnsToggle = ({
	value,
	onChange,
}: CatalogColumnsToggleProps) => (
	<div
		role='group'
		aria-label='Columnas del catálogo'
		className='inline-flex items-center rounded-full border border-neutral-200 bg-white p-0.5 shadow-xs lg:hidden'
	>
		{COLUMN_OPTIONS.map((option) => {
			const Icon = option.icon;
			const isSelected = option.value === value;

			return (
				<button
					key={option.value}
					type='button'
					aria-label={option.label}
					aria-pressed={isSelected}
					title={option.label}
					onClick={() => onChange(option.value)}
					className={cn(
						'grid size-8 cursor-pointer place-items-center rounded-full transition-colors',
						isSelected
							? 'bg-neutral-900 text-white'
							: 'text-neutral-500 hover:text-neutral-900',
					)}
				>
					<Icon className='size-4' strokeWidth={1.75} />
				</button>
			);
		})}
	</div>
);
