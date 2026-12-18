import {useEffect, useMemo, useState} from 'react';
import type {ChangeEvent} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {Link} from 'react-router';
import {Loader2, X} from 'lucide-react';
import {DELIVERY_ERROR_MESSAGES} from '@/admin/errors/delivery.error';
import {DELIVERY_IMAGE_MAX_BYTES} from '@/admin/mappers/delivery.mapper';
import {deliverySchema} from '@/admin/schemas/delivery.schema';
import type {
	DeliveryFormInput,
	DeliveryFormValues,
} from '@/admin/schemas/delivery.schema';
import {Button, buttonVariants} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {getImageValidationError} from '@/lib/image';

interface DeliveryFormProps {
	defaultValues: DeliveryFormValues;
	code?: string;
	currentImageUrl?: string;
	requirePhoto?: boolean;
	isPending: boolean;
	submitLabel: string;
	onSubmit: (values: DeliveryFormValues, photo: File | null) => void;
}

export const DeliveryForm = ({
	defaultValues,
	code,
	currentImageUrl,
	requirePhoto = false,
	isPending,
	submitLabel,
	onSubmit,
}: DeliveryFormProps) => {
	const {
		register,
		handleSubmit,
		formState: {errors},
	} = useForm<DeliveryFormInput, unknown, DeliveryFormValues>({
		resolver: zodResolver(deliverySchema),
		defaultValues,
	});

	const [photo, setPhoto] = useState<File | null>(null);
	const [photoError, setPhotoError] = useState<string | null>(null);

	const photoPreviewUrl = useMemo(
		() => (photo ? URL.createObjectURL(photo) : null),
		[photo],
	);

	useEffect(() => {
		if (!photoPreviewUrl) return;

		return () => URL.revokeObjectURL(photoPreviewUrl);
	}, [photoPreviewUrl]);

	const previewUrl = photoPreviewUrl ?? currentImageUrl ?? null;

	const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];

		if (!file) return;

		const validationError = getImageValidationError(
			file,
			DELIVERY_IMAGE_MAX_BYTES,
		);

		if (validationError) {
			setPhotoError(DELIVERY_ERROR_MESSAGES[validationError]);
			event.target.value = '';
			return;
		}

		setPhoto(file);
		setPhotoError(null);
	};

	const submit = (values: DeliveryFormValues) => {
		if (requirePhoto && !photo) {
			setPhotoError('La foto es obligatoria.');
			return;
		}

		onSubmit(values, photo);
	};

	return (
		<form
			onSubmit={handleSubmit(submit)}
			className='mx-auto flex max-w-2xl flex-col gap-5 rounded-xl border border-gray-200 bg-white p-6'
		>
			<h2 className='text-xl font-semibold'>Información del delivery</h2>

			<div className='grid gap-2'>
				<Label htmlFor='photo'>Foto</Label>
				<Input
					id='photo'
					type='file'
					accept='image/jpeg,image/png,image/webp'
					aria-invalid={!!photoError}
					onChange={handlePhotoChange}
				/>
				<p className='text-xs text-muted-foreground'>
					Retrato vertical en proporción 3/4. JPG, PNG o WebP, máximo 2 MB.
				</p>
				{photoError && (
					<p className='text-sm text-destructive'>{photoError}</p>
				)}
				{previewUrl && (
					<img
						src={previewUrl}
						alt='Vista previa de la foto'
						className='mt-2 aspect-[3/4] w-40 rounded-lg border border-gray-200 object-cover'
					/>
				)}
			</div>

			<div className='grid gap-2'>
				<Label htmlFor='name'>Nombre</Label>
				<Input
					id='name'
					placeholder='Samuel Gonzalez'
					aria-invalid={!!errors.name}
					{...register('name')}
				/>
				{errors.name && (
					<p className='text-sm text-destructive'>{errors.name.message}</p>
				)}
			</div>

			<div className='grid gap-2'>
				<Label htmlFor='shipmentsCount'>Envíos realizados</Label>
				<Input
					id='shipmentsCount'
					type='number'
					min='0'
					step='1'
					aria-invalid={!!errors.shipmentsCount}
					{...register('shipmentsCount', {valueAsNumber: true})}
				/>
				<p className='text-xs text-muted-foreground'>
					Se lleva a mano. En la lista puedes sumar un envío con el botón +.
				</p>
				{errors.shipmentsCount && (
					<p className='text-sm text-destructive'>
						{errors.shipmentsCount.message}
					</p>
				)}
			</div>

			<div className='grid gap-2'>
				<Label htmlFor='code'>Código</Label>
				{code ? (
					<>
						<Input id='code' value={code} readOnly className='bg-muted' />
						<p className='text-xs text-muted-foreground'>
							Se genera automáticamente y no se puede cambiar.
						</p>
					</>
				) : (
					<p className='rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground'>
						Se asignará al guardar
					</p>
				)}
			</div>

			<div className='flex justify-end gap-2'>
				<Link
					to='/admin/deliveries'
					className={buttonVariants({variant: 'outline'})}
				>
					<X />
					Cancelar
				</Link>
				<Button type='submit' disabled={isPending}>
					{isPending && <Loader2 className='animate-spin' />}
					{submitLabel}
				</Button>
			</div>
		</form>
	);
};
