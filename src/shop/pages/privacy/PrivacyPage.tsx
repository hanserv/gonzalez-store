export const PrivacyPage = () => {
	return (
		<section className='min-h-svh bg-gray-50 px-6 pt-28 pb-16'>
			<div className='mx-auto max-w-3xl'>
				<header className='mb-8'>
					<h1 className='font-cinzel text-3xl font-bold text-neutral-950 md:text-4xl'>
						Política de privacidad
					</h1>
					<div className='mt-2 h-1 w-12 bg-gonzalez-red' />
				</header>

				<div className='space-y-6 rounded-2xl bg-white p-6 text-sm leading-relaxed text-neutral-700 shadow-xs ring-1 ring-foreground/10 md:p-8 md:text-base'>
					<p>
						Esta política describe cómo tratamos los datos relacionados con las
						reseñas que se publican en la tienda.
					</p>

					<section className='space-y-2'>
						<h2 className='text-lg font-semibold text-neutral-950'>Reseñas</h2>
						<p>
							Al publicar una reseña, tu nombre y comentario se muestran
							públicamente. Guardamos un identificador aleatorio en tu navegador
							para evitar reseñas duplicadas. No recopilamos tu dirección IP ni
							otros datos personales.
						</p>
					</section>

					<section className='space-y-2'>
						<h2 className='text-lg font-semibold text-neutral-950'>
							Qué guardamos
						</h2>
						<p>
							De cada reseña guardamos el nombre, la calificación, el comentario
							(si lo escribes) y la fecha de publicación. También guardamos un
							identificador aleatorio (UUID) en el almacenamiento local de tu
							navegador y en nuestra base de datos para recordar que ya enviaste
							una reseña desde ese navegador. Ese identificador no está ligado a
							ninguna persona.
						</p>
					</section>

					<section className='space-y-2'>
						<h2 className='text-lg font-semibold text-neutral-950'>
							Qué no guardamos
						</h2>
						<p>
							Para las reseñas no guardamos tu dirección IP (ni siquiera
							cifrada), cookies de seguimiento, huellas del navegador, correo
							electrónico ni número de teléfono. Los filtros de spam y el límite
							de envíos se aplican sin almacenar esos datos.
						</p>
					</section>

					<section className='space-y-2'>
						<h2 className='text-lg font-semibold text-neutral-950'>
							Cómo eliminar tu reseña
						</h2>
						<p>
							Si quieres que eliminemos una reseña que publicaste, escríbenos por
							nuestras redes sociales (los enlaces están en el pie de página) y
							la borraremos manualmente. Al eliminar la reseña se conserva el
							identificador del navegador para evitar envíos duplicados.
						</p>
					</section>
				</div>
			</div>
		</section>
	);
};
