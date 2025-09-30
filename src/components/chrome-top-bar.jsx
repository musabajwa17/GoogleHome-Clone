"use client"

import React, { useState } from "react"
import TabSection from "./tab-section"
import AddressBar from "./address-bar"
import VerticalMenu from "./vertical-menu"
import { ArrowLeft, ArrowRight, RotateCw, Lock, Star, MoreVertical } from 'lucide-react'
import "../App.css" // Import global CSS


export default function ChromeTopBar({ tabs, activeTabId, onTabClick, onAddTab, onRemoveTab }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="chrome-top-bar">
      <TabSection
        tabs={tabs}
        activeTabId={activeTabId}
        onTabClick={onTabClick}
        onAddTab={onAddTab}
        onRemoveTab={onRemoveTab}
      />
      <div className="navigation-bar">
        <div className="nav-icons-left">
          <button className="nav-icon-button">
            <ArrowLeft size={16} />
          </button>
          <button className="nav-icon-button">
            <ArrowRight size={16} />
          </button>
          <button className="nav-icon-button">
            <RotateCw size={16} />
          </button>
        </div>
        <AddressBar />
        <div className="nav-icons-left"> 
          <button className="nav-icon-button" onClick={() => setShowMenu(!showMenu)}>
            <Star size={16} />
          </button>
          {/* Placeholder for puzzle piece icon */}
          <button className="nav-icon-button">
            <div className="puzzle-icon-placeholder"></div>
          </button>
          <button className="nav-icon-button" onClick={() => setShowMenu(!showMenu)}>
            <MoreVertical size={16} />
          </button>
          {showMenu && <VerticalMenu onClose={() => setShowMenu(false)} />}
        </div>
      </div>
    </div>
  )
}
