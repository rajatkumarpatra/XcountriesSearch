import { useState, useEffect, useMemo } from 'react'
import './App.css'

const COUNTRIES_API =
  'https://countries-search-data-prod-812920491762.asia-south1.run.app/countries'

function App() {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function fetchCountries() {
      try {
        const response = await fetch(COUNTRIES_API)
        if (!response.ok) {
          throw new Error(`Failed to fetch countries: ${response.status}`)
        }
        const data = await response.json()
        setCountries(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error(error)
      }
    }
    fetchCountries()
  }, [])

  const filteredCountries = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) {
      return countries
    }
    return countries.filter((country) =>
      country.common.toLowerCase().includes(term),
    )
  }, [countries, search])

  return (
    <main className="app">
      <h1 className="heading">Countries Search</h1>
      <input
        type="text"
        className="searchBar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for countries..."
        aria-label="Search countries by name"
      />
      <div className="countriesContainer">
        {filteredCountries.map((country) => (
          <div className="countryCard" key={country.common}>
            <img
              src={country.png}
              alt={`Flag of ${country.common}`}
              className="countryFlag"
            />
            <p className="countryName">{country.common}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default App
