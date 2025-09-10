import './index.css'

const HistoryItem = props => {
  const {historyDetails, deleteHistory} = props
  const {timeAccessed, logoUrl, title, domainUrl, id} = historyDetails

  const onDelete = () => {
    deleteHistory(id)
  }

  return (
    <li className="list-item">
      <div className="left-container">
        <p className="time">{timeAccessed}</p>
        <img className="domain-logo" alt="domain logo" src={logoUrl} />
        <p className="title">{title}</p>
        <p className="domain">{domainUrl}</p>
      </div>

      <button
        data-testid="delete"
        type="button"
        className="dlt-button"
        onClick={onDelete}
      >
        <img
          alt="delete"
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
        />
      </button>
    </li>
  )
}

export default HistoryItem
