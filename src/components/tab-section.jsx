import React from "react"
import Tab from "./tab"
import { Plus } from 'lucide-react'
import "../App.css" // Import global CSS



export default function TabSection({ tabs, activeTabId, onTabClick, onAddTab, onRemoveTab }) {
  return (
    <div className="tab-section">
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          id={tab.id}
          title={tab.title}
          isActive={tab.id === activeTabId}
          onClick={onTabClick}
          onClose={onRemoveTab}
        />
      ))}
      <button className="new-tab-button" onClick={onAddTab}>
        <Plus size={16} />
      </button>
    </div>
  )
}

