import './EmptyState.css'

export default function EmptyState({ title, description }) {
  return (
    <div className="empty-state" role="status">
      <p className="empty-state__title">{title}</p>
      {description ? <p className="empty-state__desc">{description}</p> : null}
    </div>
  )
}
