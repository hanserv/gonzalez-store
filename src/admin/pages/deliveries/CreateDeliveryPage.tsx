import {useNavigate} from 'react-router';
import {AdminTitle} from '@/admin/components/AdminTitle';
import {useDeliveryMutation} from '@/admin/hooks/deliveries/useDeliveryMutation';
import type {DeliveryFormValues} from '@/admin/schemas/delivery.schema';
import {DeliveryForm} from './ui/DeliveryForm';

const defaultValues: DeliveryFormValues = {
	name: '',
	shipmentsCount: 0,
};

export const CreateDeliveryPage = () => {
	const navigate = useNavigate();
	const {mutate, isPending} = useDeliveryMutation();

	const handleSubmit = (values: DeliveryFormValues, photo: File | null) => {
		mutate(
			{
				input: {
					name: values.name,
					shipmentsCount: values.shipmentsCount,
					photo,
				},
			},
			{onSuccess: () => navigate('/admin/deliveries')},
		);
	};

	return (
		<>
			<div className='mb-5 mx-auto max-w-2xl'>
				<AdminTitle
					title='Nuevo delivery'
					subtitle='La foto y el nombre se mostrarán en la tienda'
				/>
			</div>

			<DeliveryForm
				defaultValues={defaultValues}
				requirePhoto
				isPending={isPending}
				submitLabel='Crear delivery'
				onSubmit={handleSubmit}
			/>
		</>
	);
};
