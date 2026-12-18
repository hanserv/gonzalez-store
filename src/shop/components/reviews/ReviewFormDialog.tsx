import {useState} from 'react';
import {Controller, useForm, useWatch} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {Link} from 'react-router';
import {Loader2, Pencil} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Textarea} from '@/components/ui/textarea';
import {RatingLogosInput} from '@/shop/components/reviews/RatingLogos';
import {REVIEW_ERROR_MESSAGES, ReviewError} from '@/shop/errors/review.error';
import {useSubmitReview} from '@/shop/hooks/reviews/useSubmitReview';
import {
	reviewSchema,
	type ReviewFormValues,
} from '@/shop/schemas/review.schema';

const COMMENT_MAX_LENGTH = 500;

const DEFAULT_VALUES: ReviewFormValues = {
	authorName: '',
	rating: 0,
	comment: '',
	website: '',
};

interface ReviewFormDialogProps {
	onSubmitted?: () => void;
}

export const ReviewFormDialog = ({onSubmitted}: ReviewFormDialogProps) => {
	const [open, setOpen] = useState(false);
	const {
		mutate,
		isPending,
		error: submitError,
		reset: resetSubmitError,
	} = useSubmitReview();

	const {
		register,
		control,
		handleSubmit,
		reset,
		formState: {errors},
	} = useForm<ReviewFormValues>({
		resolver: zodResolver(reviewSchema),
		defaultValues: DEFAULT_VALUES,
	});

	const commentLength = (useWatch({control, name: 'comment'}) ?? '').length;

	const resetDialogState = () => {
		reset(DEFAULT_VALUES);
		resetSubmitError();
	};

	const handleOpenChange = (nextOpen: boolean) => {
		if (isPending) return;

		setOpen(nextOpen);

		if (!nextOpen) resetDialogState();
	};

	const onSubmit = (values: ReviewFormValues) => {
		if (isPending) return;

		mutate(values, {
			onSuccess: () => {
				setOpen(false);
				resetDialogState();
				onSubmitted?.();
			},
		});
	};

	const errorMessage = submitError
		? submitError instanceof ReviewError
			? REVIEW_ERROR_MESSAGES[submitError.code]
			: 'No se pudo publicar tu reseña. Inténtalo de nuevo.'
		: null;

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogTrigger
				render={
					<Button type='button' className='rounded-full px-6'>
						<Pencil className='size-4' />
						Escribir una reseña
					</Button>
				}
			/>

			<DialogContent className='max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto sm:max-w-lg'>
				<DialogHeader>
					<DialogTitle className='text-xl font-bold text-neutral-950'>
						Escribe tu reseña
					</DialogTitle>
					<DialogDescription>
						Comparte tu experiencia con Gonzalez Peña.
					</DialogDescription>
				</DialogHeader>

				<form
					onSubmit={handleSubmit(onSubmit)}
					noValidate
					className='relative space-y-4'
				>
					<div className='space-y-1.5'>
						<Label htmlFor='review-author'>Nombre</Label>
						<Input
							id='review-author'
							autoComplete='name'
							maxLength={40}
							placeholder='Tu nombre'
							aria-invalid={!!errors.authorName}
							aria-describedby={
								errors.authorName ? 'review-author-error' : undefined
							}
							{...register('authorName')}
						/>
						{errors.authorName && (
							<p id='review-author-error' className='text-xs text-destructive'>
								{errors.authorName.message}
							</p>
						)}
					</div>

					<div className='space-y-1.5'>
						<span
							id='review-rating-label'
							className='block text-sm leading-none font-medium'
						>
							Calificación
						</span>
						<Controller
							control={control}
							name='rating'
							render={({field}) => (
								<RatingLogosInput
									value={field.value}
									onChange={field.onChange}
									disabled={isPending}
									invalid={!!errors.rating}
									aria-labelledby='review-rating-label'
									aria-describedby={
										errors.rating ? 'review-rating-error' : undefined
									}
								/>
							)}
						/>
						{errors.rating && (
							<p id='review-rating-error' className='text-xs text-destructive'>
								{errors.rating.message}
							</p>
						)}
					</div>

					<div className='space-y-1.5'>
						<div className='flex items-center justify-between gap-3'>
							<Label htmlFor='review-comment'>Comentario (opcional)</Label>
							<span className='text-xs text-muted-foreground tabular-nums'>
								{commentLength}/{COMMENT_MAX_LENGTH}
							</span>
						</div>
						<Textarea
							id='review-comment'
							rows={4}
							maxLength={COMMENT_MAX_LENGTH}
							placeholder='Cuéntanos qué te pareció la tienda'
							className='min-h-24 resize-y'
							aria-invalid={!!errors.comment}
							aria-describedby={
								errors.comment ? 'review-comment-error' : undefined
							}
							{...register('comment')}
						/>
						{errors.comment && (
							<p id='review-comment-error' className='text-xs text-destructive'>
								{errors.comment.message}
							</p>
						)}
					</div>

					{/* Honeypot: real users never see it. Bots that fill it get a fake success. */}
					<div
						aria-hidden='true'
						className='pointer-events-none absolute top-auto -left-[9999px] h-px w-px overflow-hidden'
					>
						<label htmlFor='review-website'>Sitio web</label>
						<input
							id='review-website'
							type='text'
							tabIndex={-1}
							autoComplete='off'
							{...register('website')}
						/>
					</div>

					{errorMessage && (
						<p
							role='alert'
							className='rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive'
						>
							{errorMessage}
						</p>
					)}

					<p className='text-xs leading-relaxed text-muted-foreground'>
						Guardamos un identificador anónimo en tu navegador para evitar reseñas
						duplicadas.{' '}
						<Link
							to='/privacy'
							className='font-medium text-neutral-700 underline underline-offset-2 transition-colors hover:text-neutral-950'
						>
							Política de privacidad
						</Link>
					</p>

					<DialogFooter className='gap-2 sm:gap-2'>
						<Button
							type='button'
							variant='outline'
							onClick={() => handleOpenChange(false)}
							disabled={isPending}
						>
							Cancelar
						</Button>
						<Button type='submit' disabled={isPending}>
							{isPending && <Loader2 className='animate-spin' />}
							Publicar reseña
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
