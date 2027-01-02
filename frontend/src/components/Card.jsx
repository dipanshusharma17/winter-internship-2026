function Card({
  title,
  description,
  image,
  actionLabel = 'View details',
  onAction,
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      {image ? (
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div
          className="grid h-48 place-items-center bg-amber-100 text-7xl"
          aria-label={`${title} image placeholder`}
        >
          🥐
        </div>
      )}

      <div className="p-5">
        <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>

        {onAction && (
          <button
            type="button"
            onClick={onAction}
            className="mt-4 rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold hover:bg-stone-50"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </article>
  )
}

export default Card
