import clsx from 'clsx'

const variants = {
  default: 'bg-white shadow-duro',
  elevated: 'bg-white shadow-duro-lg',
  highlight: 'bg-gema shadow-duro-lg',
}

// Card refatorado: antes usava um arquivo Card.css, agora usa apenas classes do Tailwind.
// `media` aceita qualquer elemento (ilustração, vídeo...); `image` continua aceitando uma URL.
export default function Card({
  title,
  subtitle,
  image,
  imageAlt = '',
  media,
  footer,
  variant = 'default',
  className,
  children,
}) {
  return (
    <article
      className={clsx(
        'flex flex-col overflow-hidden rounded-2xl border-2 border-tinta',
        variants[variant],
        className,
      )}
    >
      {media}
      {image && !media && (
        <img src={image} alt={imageAlt} className="h-44 w-full border-b-2 border-tinta object-cover" />
      )}
      <div className="flex flex-1 flex-col gap-1 p-5">
        {title && <h3 className="text-xl font-extrabold leading-tight">{title}</h3>}
        {subtitle && <p className="text-sm font-medium text-tinta/70">{subtitle}</p>}
        {children && <div className="mt-2 text-sm leading-relaxed">{children}</div>}
      </div>
      {footer && (
        <div className="flex items-center gap-3 border-t-2 border-tinta px-5 py-4">{footer}</div>
      )}
    </article>
  )
}
