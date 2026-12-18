import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';

export type DeliveryStatusFilter = 'all' | 'active' | 'inactive';

interface DeliveryFiltersProps {
	search: string;
	status: DeliveryStatusFilter;
	onSearchChange: (value: string) => void;
	onStatusChange: (value: DeliveryStatusFilter) => void;
}

export const DeliveryFilters = ({
	search,
	status,
	onSearchChange,
	onStatusChange,
}: DeliveryFiltersProps) => (
	<div className='mb-5 grid gap-3 rounded-xl border border-gray-200 bg-white p-4 md:grid-cols-2'>
		<div className='grid gap-2'>
			<Label htmlFor='delivery-search'>Buscar</Label>
			<Input
				id='delivery-search'
				value={search}
				onChange={(event) => onSearchChange(event.target.value)}
				placeholder='Buscar por nombre o código'
			/>
		</div>

		<div className='grid gap-2'>
			<Label htmlFor='delivery-status'>Estado</Label>
			<select
				id='delivery-status'
				value={status}
				onChange={(event) =>
					onStatusChange(event.target.value as DeliveryStatusFilter)
				}
				className='h-9 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50'
			>
				<option value='all'>Todos</option>
				<option value='active'>Activos</option>
				<option value='inactive'>Inactivos</option>
			</select>
		</div>
	</div>
);
