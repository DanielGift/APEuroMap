// Available year snapshots - each corresponds to a GeoJSON file
export const AVAILABLE_YEARS = [1648, 1715, 1789, 1815, 1871, 1914, 1919, 1939, 1945, 1989]

function getBaseUrl() {
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? base : `${base}/`
}

function findNearestYear(targetYear) {
  return AVAILABLE_YEARS.reduce((prev, curr) => 
    Math.abs(curr - targetYear) < Math.abs(prev - targetYear) ? curr : prev
  )
}

export async function loadBordersForYear(year) {
  const nearestYear = findNearestYear(year)
  const baseUrl = getBaseUrl()
  
  try {
    const response = await fetch(`${baseUrl}data/borders/${nearestYear}.geojson`)
    if (!response.ok) throw new Error(`Failed to load borders for ${nearestYear}`)
    return await response.json()
  } catch (error) {
    console.error('Error loading borders:', error)
    return null
  }
}

export async function loadUnits() {
  const baseUrl = getBaseUrl()
  
  try {
    const response = await fetch(`${baseUrl}data/units.json`)
    if (!response.ok) throw new Error('Failed to load units')
    return await response.json()
  } catch (error) {
    console.error('Error loading units:', error)
    return []
  }
}
