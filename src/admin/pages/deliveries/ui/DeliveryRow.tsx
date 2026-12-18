import {useState} from 'react';
import {Link} from 'react-router';
import {Loader2, PencilIcon, PlusIcon, Trash2Icon} from 'lucide-react';
import type {Delivery} from '@/admin/interfaces/delivery.interface';
import {Button, buttonVariants} from '@/components/ui/button';
import {TableCell, TableRow} from '@/components/ui/table';

interface DeliveryThumbnailProps {
	name: string;
	url: string;
}

const DeliveryThumbnail = ({name, url}: DeliveryThumbnailProps) => {
	const [hasError, setHasError] = useState(false);

	if (hasError) {
		return (
			<div className='flex h-12 w-9 items-center justify-center rounded-md border border-gray-200 bg-muted text-xs font-semibold text-muted-foreground'>
				{name.slice(0, 1).toUpperCase()}
			</div>
		);
	}

	return (
		<img
			src={url}
			alt={name}
			onError={() => setHasError(true)}
			className='h-12 w-9 rounded-md border border-gray-200 object-cover'
		/>
	);
};

interface DeliveryRowProps {
	delivery: Delivery;
	isRegistering: boolean;
	onToggleActive: (isActive: boolean) => void;
	onRegisterShipment: () => void;
	onDeleteClick: () => void;
}

export const DeliveryRow = ({
	delivery,
	isRegistering,
	onToggleActive,
	onRegisterShipment,
	onDeleteClick,
}: DeliveryRowProps) => {
	return (
		<TableRow>
			<TableCell>
				<DeliveryThumbnail
					key={delivery.imageUrl}
					name={delivery.name}
					url={delivery.imageUrl}
				/>
			</TableCell>
			<TableCell>
				<div className='flex flex-col gap-1'>
					<p className='font-medium'>{delivery.name}</p>
					<p className='text-xs text-muted-foreground'>{delivery.code}</p>
				</div>
			</TableCell>
			<TableCell>
				<div className='flex items-center gap-2'>
					<span className='text-muted-foreground'>
						{delivery.shipmentsCount}
					</span>
					<Button
						type='button'
						variant='outline'
						size='icon-xs'
						aria-label='Registrar un envío'
						onClick={onRegisterShipment}
						disabled={isRegistering}
					>
						{isRegistering ? (
							<Loader2 className='animate-spin' />
						) : (
							<PlusIcon />
						)}
					</Button>
				</div>
			</TableCell>
			<TableCell>
				<label className='relative inline-flex cursor-pointer items-center'>
					<input
						type='checkbox'
						className='peer sr-only'
						checked={delivery.isActive}
						onChange={(event) => onToggleActive(event.target.checked)}
						aria-label={
							delivery.isActive
								? `Desactivar ${delivery.name}`
								: `Activar ${delivery.name}`
						}
					/>
					<span className='h-5 w-9 rounded-full bg-muted transition-colors peer-checked:bg-emerald-500 peer-focus-visible:ring-2 peer-focus-visible:ring-ring/50' />
					<span className='absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4' />
				</label>
			</TableCell>
			<TableCell className='text-right'>
				<Link
					to={`/admin/deliveries/${delivery.id}`}
					aria-label={`Editar ${delivery.name}`}
					className={buttonVariants({variant: 'ghost', size: 'icon'})}
				>
					<PencilIcon className='size-4 text-blue-500' />
				</Link>
				<Button
					type='button'
					variant='ghost'
					size='icon'
					aria-label={`Eliminar ${delivery.name}`}
					onClick={onDeleteClick}
				>
					<Trash2Icon className='size-4 text-destructive' />
				</Button>
			</TableCell>
		</TableRow>
	);
};
