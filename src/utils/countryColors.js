// Country color configuration - consistent across all years
// Colors chosen for visual distinction and historical associations

export const COUNTRY_COLORS = {
  // Major Powers - distinctive colors
  "France": "#2563eb",           // Royal blue
  "French Republic": "#2563eb",
  "Kingdom of France": "#2563eb",
  
  "United Kingdom": "#dc2626",   // Red (British red)
  "Great Britain": "#dc2626",
  "England": "#dc2626",
  
  "Germany": "#4b5563",          // Gray (Prussian/German)
  "German Empire": "#4b5563",
  "Prussia": "#4b5563",
  "Weimar Germany": "#4b5563",
  "Nazi Germany": "#4b5563",
  "West Germany": "#4b5563",
  "East Germany": "#6b7280",     // Lighter gray for East
  "German Confederation": "#6b7280",
  "Allied-Occupied Germany": "#9ca3af",
  
  "Russia": "#16a34a",           // Green
  "Russian Empire": "#16a34a",
  "Soviet Union": "#16a34a",
  "Soviet Russia": "#16a34a",
  
  "Austria": "#fbbf24",          // Gold/Yellow (Habsburg)
  "Austrian Empire": "#fbbf24",
  "Austria-Hungary": "#fbbf24",
  "Habsburg Monarchy": "#fbbf24",
  "Holy Roman Empire": "#f59e0b",
  
  "Spain": "#ea580c",            // Orange
  "Kingdom of Spain": "#ea580c",
  
  "Portugal": "#059669",         // Teal
  "Kingdom of Portugal": "#059669",
  
  "Italy": "#84cc16",            // Lime green
  "Kingdom of Italy": "#84cc16",
  "Sardinia-Piedmont": "#84cc16",
  "Sardinia": "#84cc16",
  "Savoy-Piedmont": "#84cc16",
  
  "Ottoman Empire": "#7c3aed",   // Purple
  "Turkey": "#7c3aed",
  
  "Poland": "#ec4899",           // Pink
  "Poland-Lithuania": "#ec4899",
  "Polish-Lithuanian Commonwealth": "#ec4899",
  "Congress Poland": "#f472b6",
  
  // Smaller Countries
  "Netherlands": "#f97316",      // Orange (House of Orange)
  "United Provinces": "#f97316",
  "Dutch Republic": "#f97316",
  
  "Belgium": "#fcd34d",          // Light yellow
  "Austrian Netherlands": "#fcd34d",
  "Spanish Netherlands": "#fcd34d",
  
  "Switzerland": "#ef4444",      // Red (Swiss cross)
  "Swiss Confederation": "#ef4444",
  
  "Sweden": "#0ea5e9",           // Light blue
  "Sweden-Norway": "#0ea5e9",
  "Kingdom of Sweden": "#0ea5e9",
  
  "Norway": "#0284c7",           // Darker blue
  
  "Denmark": "#be123c",          // Dark red
  "Denmark-Norway": "#be123c",
  "Kingdom of Denmark": "#be123c",
  
  "Finland": "#e0f2fe",          // Very light blue
  
  // Balkans
  "Greece": "#06b6d4",           // Cyan
  "Serbia": "#9333ea",           // Purple
  "Bulgaria": "#78716c",         // Brown-gray
  "Romania": "#eab308",          // Yellow
  "Yugoslavia": "#7e22ce",       // Deeper purple
  "Albania": "#dc2626",          // Red
  
  // Baltic States
  "Estonia": "#0d9488",          // Teal
  "Latvia": "#831843",           // Maroon
  "Lithuania": "#ca8a04",        // Dark yellow
  
  // Italian States (pre-unification)
  "Papal States": "#fef08a",     // Pale yellow
  "Two Sicilies": "#bef264",     // Light lime
  "Kingdom of the Two Sicilies": "#bef264",
  "Venice": "#22d3d1",           // Turquoise
  "Naples": "#bef264",
  "Kingdom of Naples": "#bef264",
  
  // Central European
  "Hungary": "#65a30d",          // Olive green
  "Czechoslovakia": "#d946ef",   // Magenta
  "Czech Republic": "#d946ef",
  
  // Default for unlisted
  "default": "#94a3b8"           // Slate gray
}

// Get color for a country, handling name variations
export function getCountryColor(name) {
  // Direct match
  if (COUNTRY_COLORS[name]) {
    return COUNTRY_COLORS[name]
  }
  
  // Try partial matches
  for (const [key, color] of Object.entries(COUNTRY_COLORS)) {
    if (name.includes(key) || key.includes(name)) {
      return color
    }
  }
  
  return COUNTRY_COLORS.default
}
