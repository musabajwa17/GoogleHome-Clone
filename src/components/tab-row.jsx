"use client"

import React from "react"
import TabSection from "./tab-section"
import { Minus, Square, X, Copy } from "lucide-react"

export default function TabRow({
  tabs,
  activeTabId,
  onTabClick,
  onAddTab,
  onRemoveTab,
  onMinimize,
  onMaximize,
  onClose,
  isMaximized
}) {
  return (
    <div className="tab-row flex items-center">
      {/* Tabs on left */}
      <TabSection
        tabs={tabs}
        activeTabId={activeTabId}
        onTabClick={onTabClick}
        onAddTab={onAddTab}
        onRemoveTab={onRemoveTab}
      />

      {/* Controls on right */}
      <div className="window-controls ml-auto flex">
        <button className="control-button" onClick={onMinimize}>
          <Minus size={12} />
        </button>
        <button className="control-button" onClick={onMaximize}>
          {isMaximized ? <Copy size={12} /> : <Square size={12} />}
        </button>
        <button className="control-button" onClick={onClose}>
          <X size={12} />
        </button>
      </div>
    </div>
  )
}
