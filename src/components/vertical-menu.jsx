import React, { useEffect, useRef } from 'react'
import "../App.css" // Import global CSS


export default function VerticalMenu({ onClose }) {
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event
    ) => {
      if (menuRef.current && !menuRef.current.contains(event.target )) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [onClose])

  return (
    <div className="vertical-menu-dropdown" ref={menuRef}>
      <ul>
        <li>New Tab</li>
        <li>New Window</li>
        <li>History</li>
        <li>Downloads</li>
        <li>Settings</li>
        <hr />
        <li>Help</li>
        <li>Exit</li>
      </ul>
    </div>
  )
}
