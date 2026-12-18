import {Link, Navigate, useNavigate, useParams} from 'react-router';
import {AdminTitle} from '@/admin/components/AdminTitle';
import {useDelivery} from '@/admin/hooks/deliveries/useDelivery';
import {useDeliveryMutation} from '@/admin/hooks/deliveries/useDeliveryMutation';
import type {DeliveryFormValues} from '@/admin/schemas/delivery.schema';
import {buttonVariants} from '@/components/ui/button';
import {Skeleton} from '@/components/ui/skeleton';
import {DeliveryForm} from './ui/DeliveryForm';

export const EditDeliveryPage = () => {
	const {id} = useParams();
	const navigate = useNavigate();

	if (!id) return <Navigate to='/admin/deliveries' replace />;

	return (
		<EditDeliveryContent id={id} onDone={() => navigate('/admin/deliveries')} />
	);
};

interface EditDeliveryContentProps {
	id: string;
	onDone: () => void;
}

const EditDeliveryContent = ({id, onDone}: EditDeliveryContentProps) => {
	const {data: delivery, isLoading, isError} = useDelivery(id);
	const {mutate, isPending} = useDeliveryMutation();

	const handleSubmit = (values: DeliveryFormValues, photo: File | null) => {
		mutate(
			{
				id,
				input: {
					name: values.name,
					shipmentsCount: values.shipmentsCount,
					photo,
				},
			},
			{onSuccess: onDone},
		);
	};

	return (
		<>
			<div className='mb-5 mx-auto max-w-2xl'>
				<AdminTitle
					title='Editar delivery'
					subtitle='Actualiza los datos del delivery'
				/>
			</div>

			{isLoading && (
				<div className='mx-auto flex max-w-2xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6'>
					<Skeleton className='h-9 w-full' />
					<Skeleton className='h-9 w-full' />
					<Skeleton className='h-40 w-32' />
				</div>
			)}

			{isError && (
				<div className='mx-auto flex max-w-2xl flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-10 text-center'>
					<p className='text-sm text-muted-foreground'>
						No se encontró el delivery.
					</p>
					<Link
						to='/admin/deliveries'
						className={buttonVariants({variant: 'outline', size: 'sm'})}
					>
						Volver a deliveries
					</Link>
				</div>
			)}

			{delivery && (
				<DeliveryForm
					defaultValues={{
						name: delivery.name,
						shipmentsCount: delivery.shipmentsCount,
					}}
					code={delivery.code}
					currentImageUrl={delivery.imageUrl}
					isPending={isPending}
					submitLabel='Guardar cambios'
					onSubmit={handleSubmit}
				/>
			)}
		</>
	);
};
