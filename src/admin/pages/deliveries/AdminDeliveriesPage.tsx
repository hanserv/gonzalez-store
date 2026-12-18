import {useMemo, useState} from 'react';
import {Link} from 'react-router';
import {PlusIcon} from 'lucide-react';
import {AdminTitle} from '@/admin/components/AdminTitle';
import {useDeliveries} from '@/admin/hooks/deliveries/useDeliveries';
import {useRegisterShipment} from '@/admin/hooks/deliveries/useRegisterShipment';
import {useSetDeliveryActive} from '@/admin/hooks/deliveries/useSetDeliveryActive';
import type {Delivery} from '@/admin/interfaces/delivery.interface';
import {Button, buttonVariants} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import {DeleteDeliveryDialog} from './ui/DeleteDeliveryDialog';
import {DeliveryFilters} from './ui/DeliveryFilters';
import type {DeliveryStatusFilter} from './ui/DeliveryFilters';
import {DeliveryRow} from './ui/DeliveryRow';

const SKELETON_ROWS = 4;
const COLUMNS = 5;

export const AdminDeliveriesPage = () => {
	const {data: deliveries, isLoading, isError, refetch} = useDeliveries();
	const {mutate: setActive} = useSetDeliveryActive();
	const {
		mutate: registerShipment,
		isPending: isRegistering,
		variables: registeringId,
	} = useRegisterShipment();
	const [search, setSearch] = useState('');
	const [status, setStatus] = useState<DeliveryStatusFilter>('all');
	const [deliveryToDelete, setDeliveryToDelete] = useState<Delivery | null>(
		null,
	);

	const filteredDeliveries = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();

		return (deliveries ?? []).filter((delivery) => {
			const matchesSearch =
				normalizedSearch.length === 0 ||
				delivery.name.toLowerCase().includes(normalizedSearch) ||
				delivery.code.toLowerCase().includes(normalizedSearch);
			const matchesStatus =
				status === 'all' ||
				(status === 'active' ? delivery.isActive : !delivery.isActive);

			return matchesSearch && matchesStatus;
		});
	}, [deliveries, search, status]);

	return (
		<>
			<div className='mb-5 flex items-center justify-between gap-4'>
				<AdminTitle
					title='Deliveries'
					subtitle='Administra a las personas que entregan los pedidos.'
				/>

				<div className='flex justify-end gap-4'>
					<Link to='/admin/deliveries/new' className={buttonVariants()}>
						<PlusIcon />
						Nuevo delivery
					</Link>
				</div>
			</div>

			<DeliveryFilters
				search={search}
				status={status}
				onSearchChange={setSearch}
				onStatusChange={setStatus}
			/>

			<Table className='border border-gray-200 bg-white shadow-xs'>
				<TableHeader>
					<TableRow>
						<TableHead>Imagen</TableHead>
						<TableHead>Delivery</TableHead>
						<TableHead>Envíos</TableHead>
						<TableHead>Activo</TableHead>
						<TableHead className='text-right'>Acciones</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody>
					{isLoading &&
						Array.from({length: SKELETON_ROWS}).map((_, index) => (
							<TableRow key={index}>
								{Array.from({length: COLUMNS}).map((__, cellIndex) => (
									<TableCell key={cellIndex}>
										<Skeleton className='h-5 w-full max-w-40' />
									</TableCell>
								))}
							</TableRow>
						))}

					{isError && (
						<TableRow>
							<TableCell colSpan={COLUMNS} className='py-10 text-center'>
								<p className='mb-3 text-sm text-muted-foreground'>
									No se pudieron cargar los deliveries.
								</p>
								<Button variant='outline' size='sm' onClick={() => refetch()}>
									Reintentar
								</Button>
							</TableCell>
						</TableRow>
					)}

					{!isLoading && !isError && deliveries?.length === 0 && (
						<TableRow>
							<TableCell
								colSpan={COLUMNS}
								className='py-10 text-center text-sm text-muted-foreground'
							>
								Aún no hay deliveries. Agrega el primero.
							</TableCell>
						</TableRow>
					)}

					{filteredDeliveries.map((delivery) => (
						<DeliveryRow
							key={delivery.id}
							delivery={delivery}
							isRegistering={isRegistering && registeringId === delivery.id}
							onToggleActive={(isActive) =>
								setActive({id: delivery.id, isActive})
							}
							onRegisterShipment={() => registerShipment(delivery.id)}
							onDeleteClick={() => setDeliveryToDelete(delivery)}
						/>
					))}

					{!isLoading &&
						!isError &&
						(deliveries?.length ?? 0) > 0 &&
						filteredDeliveries.length === 0 && (
							<TableRow>
								<TableCell
									colSpan={COLUMNS}
									className='py-10 text-center text-sm text-muted-foreground'
								>
									No hay deliveries que coincidan con esos filtros.
								</TableCell>
							</TableRow>
						)}
				</TableBody>
			</Table>

			<DeleteDeliveryDialog
				delivery={deliveryToDelete}
				onClose={() => setDeliveryToDelete(null)}
			/>
		</>
	);
};
