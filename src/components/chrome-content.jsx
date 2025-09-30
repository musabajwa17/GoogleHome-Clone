import React from "react"
import { Search, Mic, Camera, Sparkles, Plus, SearchSlash, Sparkle } from 'lucide-react'
import "../App.css" // Import global CSS


export default function ChromeContent({ activeTab }) {
  if (activeTab.type === 'google') {
    return (
      <div className="chrome-content google-page">
  

        <div className="google-logo">Google</div>
        <div className="main-search-bar">
          <Search size={18} className="main-search-icon" />
          <input type="text" placeholder="Search Google or type a URL" className="main-search-input" />
         <svg width="0" height="0">
  <defs>
    <linearGradient id="googleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop stopColor="#4285F4" offset="0%" />
      <stop stopColor="#EA4335" offset="25%" />
      <stop stopColor="#FBBC05" offset="50%" />
      <stop stopColor="#34A853" offset="75%" />
    </linearGradient>
  </defs>
</svg>

<Mic size={19} strokeWidth={2} style={{ stroke: 'url(#googleGradient)' }} className="main-search-icon" />
<Camera size={18} strokeWidth={2} style={{ stroke: 'url(#googleGradient)' }} className="main-search-icon" />

          <button className="main-ai-mode-button">
            <Search size={15} strokeWidth={2} /> AI Mode
          </button>
        </div>
        <div className="shortcuts">
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>CreepJS</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>v0</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>Techilife</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>Web Store</span>
          </div>
          <div className="shortcut-item add-shortcut">
            <Plus size={24} className="shortcut-add-icon" />
            <span>Add shortcut</span>
          </div>
        </div>
       
      </div>
    )
  } else {
    return (
      <div className="chrome-content generic-page">
        <div className="tab-specific-content">
          <h2>{activeTab.title}</h2>
          <p>{activeTab.content}</p>
        </div>
      </div>
    )
  }
}
