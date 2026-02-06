import { useApp } from '../context/AppContext'

function Sidebar() {
  const {
    sidebarMode, setSidebarMode,
    selectedRegion, setSelectedRegion,
    selectedEvent, setSelectedEvent,
    currentUnit,
    answers,
    updateAnswer,
    clearUnitAnswers,
    exportAnswers,
    setYear
  } = useApp()

  const renderInfo = () => {
    if (selectedRegion) {
      return (
        <div className="info-content">
          <div className="info-header">
            <h2>{selectedRegion.name}</h2>
            <button className="btn-close" onClick={() => setSelectedRegion(null)}>×</button>
          </div>
          <span className="info-type">{selectedRegion.type}</span>
          {selectedRegion.ruler && (
            <p className="info-ruler"><strong>Ruler:</strong> {selectedRegion.ruler}</p>
          )}
          {selectedRegion.capital && (
            <p className="info-capital"><strong>Capital:</strong> {selectedRegion.capital}</p>
          )}
          <p className="info-description">{selectedRegion.description}</p>
        </div>
      )
    }

    if (selectedEvent) {
      return (
        <div className="info-content event-content">
          <div className="info-header">
            <h2>{selectedEvent.title}</h2>
            <button className="btn-close" onClick={() => setSelectedEvent(null)}>×</button>
          </div>
          <div className="event-date">{selectedEvent.date || selectedEvent.year}</div>
          
          <div className="event-summary">
            <h4>Key Points</h4>
            <ul>
              {selectedEvent.summary.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          {selectedEvent.question && (
            <div className="event-question">
              <h4>📝 Analysis Question</h4>
              <p className="question-text">{selectedEvent.question.text}</p>
              {selectedEvent.question.hint && (
                <p className="question-hint">💡 {selectedEvent.question.hint}</p>
              )}
              <textarea
                className="answer-textarea"
                placeholder="Type your analysis here..."
                value={answers[selectedEvent.question.id]?.value || ''}
                onChange={(e) => updateAnswer(selectedEvent.question.id, e.target.value)}
              />
              {answers[selectedEvent.question.id] && (
                <span className="autosave">✓ Saved</span>
              )}
            </div>
          )}
        </div>
      )
    }

    return (
      <div className="info-empty">
        <div className="empty-icon">🗺️</div>
        <h3>Select Something</h3>
        <p>Click on a country or event marker to see details</p>
      </div>
    )
  }

  const renderMission = () => {
    if (!currentUnit) {
      return (
        <div className="info-empty">
          <div className="empty-icon">📚</div>
          <h3>Select a Unit</h3>
          <p>Choose an AP Euro unit from the left panel to begin</p>
        </div>
      )
    }

    const allQuestionIds = [
      ...currentUnit.questions.map(q => q.id),
      ...currentUnit.events.filter(e => e.question).map(e => e.question.id)
    ]
    const answeredCount = allQuestionIds.filter(id => answers[id]?.value).length

    return (
      <div className="mission-content">
        <div className="mission-header-info">
          <h2>{currentUnit.title}</h2>
          <p className="mission-range">{currentUnit.yearRange}</p>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(answeredCount / allQuestionIds.length) * 100}%` }}
            />
          </div>
          <span className="progress-text">{answeredCount}/{allQuestionIds.length} answered</span>
        </div>

        <div className="mission-intro">
          <p>{currentUnit.introduction}</p>
        </div>

        <div className="mission-questions">
          <h3>Mission Questions</h3>
          {currentUnit.questions.map((q, idx) => (
            <div key={q.id} className="question-card">
              <div className="question-num">{idx + 1}</div>
              <div className="question-body">
                <p className="question-text">{q.text}</p>
                {q.hint && <p className="question-hint">💡 {q.hint}</p>}
                {q.suggestedYear && (
                  <button 
                    className="btn btn-sm btn-ghost"
                    onClick={() => setYear(q.suggestedYear)}
                  >
                    📅 View {q.suggestedYear}
                  </button>
                )}
                <textarea
                  className="answer-textarea"
                  placeholder="Your answer..."
                  value={answers[q.id]?.value || ''}
                  onChange={(e) => updateAnswer(q.id, e.target.value)}
                />
                {answers[q.id] && <span className="autosave">✓ Saved</span>}
              </div>
            </div>
          ))}
        </div>

        {currentUnit.events.some(e => e.question) && (
          <div className="event-questions">
            <h3>Event Analysis Questions</h3>
            <p className="event-questions-hint">
              Click on event markers on the map to answer these questions
            </p>
            {currentUnit.events.filter(e => e.question).map((event) => (
              <div 
                key={event.question.id} 
                className={`event-question-preview ${answers[event.question.id]?.value ? 'answered' : ''}`}
                onClick={() => {
                  setSelectedEvent(event)
                  setSidebarMode('info')
                  setYear(event.year)
                }}
              >
                <span className="event-icon">{event.type === 'war' ? '⚔️' : event.type === 'revolution' ? '🔥' : '📜'}</span>
                <span className="event-title">{event.title} ({event.year})</span>
                <span className="event-status">
                  {answers[event.question.id]?.value ? '✓' : '○'}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mission-actions">
          <button className="btn btn-danger" onClick={clearUnitAnswers}>
            Clear Answers
          </button>
          <button className="btn btn-secondary" onClick={() => exportAnswers('csv')}>
            Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => exportAnswers('json')}>
            Export JSON
          </button>
        </div>
      </div>
    )
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-tabs">
        <button 
          className={`tab ${sidebarMode === 'info' ? 'active' : ''}`}
          onClick={() => setSidebarMode('info')}
        >
          Info
        </button>
        <button 
          className={`tab ${sidebarMode === 'mission' ? 'active' : ''}`}
          onClick={() => setSidebarMode('mission')}
        >
          Mission
        </button>
      </div>

      <div className="sidebar-content">
        {sidebarMode === 'info' && renderInfo()}
        {sidebarMode === 'mission' && renderMission()}
      </div>
    </aside>
  )
}

export default Sidebar
