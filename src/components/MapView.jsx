import { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useApp } from '../context/AppContext'
import { getCountryColor } from '../utils/countryColors'

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const eventIcons = {
  war: '⚔️',
  treaty: '📜',
  revolution: '🔥',
  political: '👑',
  economic: '💰',
  social: '👥',
  cultural: '🎭',
  default: '📍'
}

function createEventIcon(type) {
  return L.divIcon({
    className: 'event-marker',
    html: `<span class="event-marker-icon">${eventIcons[type] || eventIcons.default}</span>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}

function CountryLabels({ borders, show }) {
  const map = useMap()
  
  useEffect(() => {
    if (!borders || !show) return
    
    const labels = []
    
    borders.features.forEach(feature => {
      if (feature.properties?.name && feature.properties?.labelLat) {
        const label = L.marker(
          [feature.properties.labelLat, feature.properties.labelLng],
          {
            icon: L.divIcon({
              className: 'country-label',
              html: feature.properties.name,
              iconSize: [120, 20],
              iconAnchor: [60, 10],
            }),
            interactive: false,
          }
        )
        label.addTo(map)
        labels.push(label)
      }
    })
    
    return () => labels.forEach(l => map.removeLayer(l))
  }, [map, borders, show])
  
  return null
}

// Use consistent country colors across all time periods
function getRegionStyle(feature) {
  const countryName = feature.properties?.name || ''
  const fillColor = getCountryColor(countryName)
  
  return {
    fillColor: fillColor,
    weight: 2,
    opacity: 1,
    color: '#1a202c',
    fillOpacity: 0.6,
  }
}

const hoverStyle = {
  weight: 3,
  color: '#fbbf24',
  fillOpacity: 0.75,
}

function MapView() {
  const { 
    borders, 
    year,
    showBorders, 
    showLabels,
    showEvents,
    visibleEvents,
    setSelectedRegion,
    setSelectedEvent,
    setSidebarMode,
    presentationMode
  } = useApp()

  const geoJsonKey = useMemo(() => 
    borders ? `borders-${year}-${Date.now()}` : 'none', 
    [borders, year]
  )

  const onEachFeature = (feature, layer) => {
    layer.on({
      mouseover: (e) => {
        e.target.setStyle(hoverStyle)
        e.target.bringToFront()
      },
      mouseout: (e) => {
        e.target.setStyle(getRegionStyle(feature))
      },
      click: () => {
        if (feature.properties) {
          setSelectedRegion(feature.properties)
          setSelectedEvent(null)
          setSidebarMode('info')
        }
      }
    })
  }

  const handleEventClick = (event) => {
    setSelectedEvent(event)
    setSelectedRegion(null)
    setSidebarMode('info')
  }

  return (
    <div className="map-container">
      <MapContainer
        center={[50.0, 10.0]}
        zoom={presentationMode ? 4 : 4}
        style={{ height: '100%', width: '100%' }}
        minZoom={3}
        maxZoom={8}
        maxBounds={[[-10, -30], [75, 60]]}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {showBorders && borders && (
          <GeoJSON
            key={geoJsonKey}
            data={borders}
            style={getRegionStyle}
            onEachFeature={onEachFeature}
          />
        )}
        
        {showLabels && <CountryLabels borders={borders} show={showBorders} />}
        
        {showEvents && visibleEvents.map((event, idx) => (
          <Marker
            key={`${event.id}-${idx}`}
            position={[event.lat, event.lng]}
            icon={createEventIcon(event.type)}
            eventHandlers={{ click: () => handleEventClick(event) }}
          >
            <Popup>
              <strong>{event.title}</strong><br />
              <em>{event.year}</em>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default MapView
