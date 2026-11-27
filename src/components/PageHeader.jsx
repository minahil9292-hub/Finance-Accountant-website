import './page-header.css'

export default function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <div className="container">
        <p className="page-header__crumb">
          <a href="/">Home</a> / {title}
        </p>
        <span className="page-header__pill">{title}</span>
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </header>
  )
}
