import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { loadBordersForYear, loadUnits, AVAILABLE_YEARS } from '../utils/dataLoader'

const AppContext = createContext(null)

const STORAGE_KEY = 'ap-euro-answers'

export function AppProvider({ children }) {
  // Get URL params
  const params = new URLSearchParams(window.location.search)
  const initialYear = params.get('year') ? parseInt(params.get('year')) : 1648
  const initialUnit = params.get('unit') || null

  // Core state
  const [year, setYear] = useState(initialYear)
  const [borders, setBorders] = useState(null)
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentUnit, setCurrentUnit] = useState(null)

  // UI state
  const [showBorders, setShowBorders] = useState(true)
  const [showEvents, setShowEvents] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [sidebarMode, setSidebarMode] = useState('info') // 'info', 'mission', 'answers'
  const [presentationMode, setPresentationMode] = useState(false)

  // Answers state (persisted to localStorage)
  const [answers, setAnswers] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  })

  // Save answers to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
  }, [answers])

  // Load initial data
  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const unitsData = await loadUnits()
        setUnits(unitsData)
        
        if (initialUnit) {
          const unit = unitsData.find(u => u.id === initialUnit)
          if (unit) {
            setCurrentUnit(unit)
            setSidebarMode('mission')
            if (unit.startYear) setYear(unit.startYear)
          }
        }
      } catch (err) {
        console.error('Failed to load units:', err)
      }
      setLoading(false)
    }
    load()
  }, [initialUnit])

  // Load borders when year changes
  useEffect(() => {
    const load = async () => {
      const data = await loadBordersForYear(year)
      setBorders(data)
    }
    load()
  }, [year])

  // Get events for current unit and year range
  const visibleEvents = useMemo(() => {
    if (!currentUnit) return []
    return currentUnit.events.filter(e => {
      return e.year >= year - 10 && e.year <= year + 10
    })
  }, [currentUnit, year])

  // Update answer
  const updateAnswer = useCallback((questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: {
        value,
        updatedAt: new Date().toISOString()
      }
    }))
  }, [])

  // Clear answers for current unit
  const clearUnitAnswers = useCallback(() => {
    if (!currentUnit) return
    setAnswers(prev => {
      const next = { ...prev }
      currentUnit.questions.forEach(q => {
        delete next[q.id]
      })
      currentUnit.events.forEach(e => {
        if (e.question) delete next[e.question.id]
      })
      return next
    })
  }, [currentUnit])

  // Export answers
  const exportAnswers = useCallback((format = 'json') => {
    if (!currentUnit) return
    
    const allQuestions = [
      ...currentUnit.questions,
      ...currentUnit.events.filter(e => e.question).map(e => e.question)
    ]
    
    const data = {
      unit: currentUnit.title,
      exportDate: new Date().toISOString(),
      answers: allQuestions.map(q => ({
        question: q.text,
        answer: answers[q.id]?.value || '',
        type: q.type || 'mission'
      }))
    }

    let content, filename, mimeType
    if (format === 'csv') {
      const rows = [['Question', 'Answer', 'Type']]
      data.answers.forEach(a => {
        rows.push([`"${a.question.replace(/"/g, '""')}"`, `"${a.answer.replace(/"/g, '""')}"`, a.type])
      })
      content = rows.map(r => r.join(',')).join('\n')
      filename = `${currentUnit.id}-answers.csv`
      mimeType = 'text/csv'
    } else {
      content = JSON.stringify(data, null, 2)
      filename = `${currentUnit.id}-answers.json`
      mimeType = 'application/json'
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [currentUnit, answers])

  const value = {
    // State
    year, setYear,
    borders,
    units,
    loading,
    currentUnit, setCurrentUnit,
    showBorders, setShowBorders,
    showEvents, setShowEvents,
    showLabels, setShowLabels,
    selectedRegion, setSelectedRegion,
    selectedEvent, setSelectedEvent,
    sidebarMode, setSidebarMode,
    presentationMode, setPresentationMode,
    answers,
    visibleEvents,
    availableYears: AVAILABLE_YEARS,
    
    // Actions
    updateAnswer,
    clearUnitAnswers,
    exportAnswers,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
