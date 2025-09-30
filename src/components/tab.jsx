import React from "react"
import { X } from 'lucide-react'
import "../App.css"

export default function Tab({ id, title, isActive, onClick, onClose }) {
  const handleCloseClick = (e) => {
    e.stopPropagation()
    onClose(id)
  }

  return (
    <div className={`tab ${isActive ? "active" : ""}`} onClick={() => onClick(id)}>
      {/* Chrome Icon as Image */}
     <img
  src="https://www.svgrepo.com/show/327343/logo-chrome.svg"
  alt="Chrome Icon"
  width={14}
  height={14}
  className="tab-icon"
/>


      <span className="tab-title">{title}</span>

      <button className="tab-close-button" onClick={handleCloseClick}>
        <X size={12} />
      </button>
    </div>
  )
}
