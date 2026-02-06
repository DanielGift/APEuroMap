import { useApp } from './context/AppContext'
import Header from './components/Header'
import LeftPanel from './components/LeftPanel'
import MapView from './components/MapView'
import Sidebar from './components/Sidebar'

function App() {
  const { loading, presentationMode, setPresentationMode, year, setYear } = useApp()

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <h2>Loading AP Euro Map...</h2>
        </div>
      </div>
    )
  }

  return (
    <div className={`app ${presentationMode ? 'presentation-mode' : ''}`}>
      {!presentationMode && <Header />}
      
      <main className="main-content">
        {!presentationMode && <LeftPanel />}
        <MapView />
        {!presentationMode && <Sidebar />}
      </main>

      {presentationMode && (
        <div className="presentation-controls">
          <div className="presentation-year">
            <span className="year-label">Year</span>
            <span className="year-value">{year}</span>
          </div>
          <input
            type="range"
            min="1648"
            max="1991"
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
            className="presentation-slider"
          />
          <button 
            className="btn btn-secondary"
            onClick={() => setPresentationMode(false)}
          >
            Exit
          </button>
        </div>
      )}
    </div>
  )
}

export default App
