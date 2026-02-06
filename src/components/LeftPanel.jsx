import { useApp } from '../context/AppContext'

function LeftPanel() {
  const { 
    year, setYear, 
    availableYears,
    showBorders, setShowBorders,
    showEvents, setShowEvents,
    showLabels, setShowLabels,
    units,
    currentUnit, setCurrentUnit,
    setSidebarMode
  } = useApp()

  const snapYear = availableYears.reduce((prev, curr) => 
    Math.abs(curr - year) < Math.abs(prev - year) ? curr : prev
  )

  const handleUnitSelect = (unit) => {
    setCurrentUnit(unit)
    setSidebarMode('mission')
    if (unit.startYear) setYear(unit.startYear)
  }

  return (
    <aside className="left-panel">
      {/* Timeline */}
      <div className="panel-section timeline-section">
        <h3 className="panel-section-title">Timeline</h3>
        <div className="year-display">
          <div className="year-value">{year}</div>
          <div className="year-snap">Showing: {snapYear}</div>
        </div>
        <input
          type="range"
          min="1648"
          max="1991"
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          className="timeline-slider"
        />
        <div className="year-markers">
          <span>1648</span>
          <span>1815</span>
          <span>1914</span>
          <span>1991</span>
        </div>
      </div>

      {/* Display Toggles */}
      <div className="panel-section">
        <h3 className="panel-section-title">Display</h3>
        <div className="toggle-group">
          <label className="toggle-item">
            <span>Borders</span>
            <button 
              className={`toggle-switch ${showBorders ? 'active' : ''}`}
              onClick={() => setShowBorders(!showBorders)}
            />
          </label>
          <label className="toggle-item">
            <span>Events</span>
            <button 
              className={`toggle-switch ${showEvents ? 'active' : ''}`}
              onClick={() => setShowEvents(!showEvents)}
            />
          </label>
          <label className="toggle-item">
            <span>Labels</span>
            <button 
              className={`toggle-switch ${showLabels ? 'active' : ''}`}
              onClick={() => setShowLabels(!showLabels)}
            />
          </label>
        </div>
      </div>

      {/* Units */}
      <div className="panel-section">
        <h3 className="panel-section-title">AP Euro Units</h3>
        <div className="unit-list">
          {units.map(unit => (
            <button
              key={unit.id}
              className={`unit-item ${currentUnit?.id === unit.id ? 'active' : ''}`}
              onClick={() => handleUnitSelect(unit)}
            >
              <span className="unit-number">{unit.number}</span>
              <span className="unit-name">{unit.shortTitle}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Jump */}
      <div className="panel-section">
        <h3 className="panel-section-title">Jump to Year</h3>
        <div className="quick-jump">
          {availableYears.map(y => (
            <button
              key={y}
              className={`btn btn-sm ${year === y ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setYear(y)}
            >
              {y}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default LeftPanel
