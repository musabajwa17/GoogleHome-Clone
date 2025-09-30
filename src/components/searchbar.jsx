import React, { useState } from "react"
import { Search, Star } from 'lucide-react'
import "../App.css" // Import global CSS

export default function SearchBar() {
  const [inputValue, setInputValue] = useState("")

  const handleChange = (e) => {
    setInputValue(e.target.value)
  }

  return (
    <div className="address-bar-container">
      <div className="address-bar">

        <Search size={14} className="search-bar-icon" />
        <input
          type="text"
          placeholder="Search Google or type a URL"
          className="address-input"
          value={inputValue}
          onChange={handleChange}
        />
        <Star size={16} className="address-bar-icon" />
      </div>
    </div>
  )
}

