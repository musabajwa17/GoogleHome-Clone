import React, { useState } from "react"
import { Search, Mic, Camera, Sparkles, SearchSlash } from 'lucide-react'
import "../App.css" // Import global CSS

export default function AddressBar() {
  const [inputValue, setInputValue] = useState("https://example.com")

  const handleChange = (e) => {
    setInputValue(e.target.value)
  }

  return (
    <div className="address-bar-container">
      <div className="address-bar">
        <Search size={16} className="address-bar-icon" />
        <input
          type="text"
          placeholder="Search Google or type a URL"
          className="address-input"
          value={inputValue}
          onChange={handleChange}
        />
        <Mic size={16} className="address-bar-icon" />
        <Camera size={16} className="address-bar-icon" />
        <button className="ai-mode-button">
          <SearchSlash size={14} /> AI Mode
        </button>
      </div>
    </div>
  )
}

