import { useApp } from '../context/AppContext'

function Header() {
  const { setPresentationMode } = useApp()

  return (
    <header className="header">
      <div className="header-title">
        <h1>AP Euro: <span>Europe Through Time</span></h1>
      </div>
      
      <div className="header-actions">
        <button 
          className="btn btn-secondary"
          onClick={() => setPresentationMode(true)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
          </svg>
          Present
        </button>
      </div>
    </header>
  )
}

export default Header
