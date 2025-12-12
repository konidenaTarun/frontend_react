 import { useState } from 'react'
import './App.css'

function App() {
  const [searchValue, setSearchValue] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [institute, setInstitute] = useState('aec')

  const handleSearch = () => {
    if (!searchValue.trim()) return; // Prevent empty search
    const baseUrl = `https://info.aec.edu.in/${institute}/StudentPhotos/`
    const imageExtension = '.jpg'
    const fullUrl = `${baseUrl}${searchValue}${imageExtension}`
    setImageUrl(fullUrl)
  }

  // ✅ Function to handle "Enter" key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="form-container">
      <h2 className="form-heading">Search Student by Roll Number</h2>

      <div className="form-group">
        <label htmlFor="institute" className="form-label">Select Campus :</label>
        <select
          id="institute"
          className="form-select"
          value={institute}
          onChange={e => setInstitute(e.target.value)}
        >
          <option value="aec">AEC</option>
          <option value="acet">ACET</option>
        </select>
      </div>

      <div className="form-group">
        <input
          type="text"
          className="form-input"
          placeholder="Enter roll number..."
          value={searchValue}
          onChange={e => setSearchValue(e.target.value)}
          onKeyDown={handleKeyDown} // 👈 Added Enter key event listener
        />
        <button className="form-button" onClick={handleSearch}>Search</button>
      </div>

      {imageUrl && (
        <div className="result-container">
          <p>Result for: <b>{searchValue}</b></p>
          <img
            src={imageUrl}
            alt="Student"
            className="student-img"
            onError={e => e.target.style.display = 'none'}
          />
        </div>
      )}
    </div>
  )
}

export default App
