type IdeaCardProps = {
  title: string
  imageUrl?: string
  publishedAt?: string
}

export default function IdeaCard({ title, imageUrl, publishedAt }: IdeaCardProps) {
  return (
    <article className="idea-card">
      <div className="card-image-container">
        <img
          src={imageUrl ?? 'https://via.placeholder.com/640x480?text=No+Image'}
          alt={title}
          loading="lazy"
          className="card-image"
        />
      </div>
      <div className="card-body">
        <p className="card-meta">
          {publishedAt
            ? new Date(publishedAt).toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              })
            : 'Unknown date'}
        </p>
        <h3 className="card-title">{title}</h3>
      </div>
    </article>
  )
}
