"use client"

import React, { useState, useCallback } from "react"
import TabSection from "./tab-section"
import VerticalMenu from "./vertical-menu"
import ChromeContent from './chrome-content'
import { Minus, Square, X, Copy, ArrowLeft, ArrowRight, RotateCw, MoreVertical, SearchCodeIcon, SearchCheckIcon, Puzzle, PuzzleIcon, LucidePuzzle, UserCircle, Lamp, FlaskConical, Sparkles, Pencil } from 'lucide-react'
import "../App.css"
import SearchBar from "./searchbar"

export default function ChromeWindow() {
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [showMenu, setShowMenu] = useState(false)

  const [tabs, setTabs] = useState([
    { id: "tab-home", title: "New Tab", type: "google", content: "Welcome to new tab!" },
    { id: "tab-2", title: "Tab 2", type: "text", content: "This is the tab 2 content." },
  ])
  const [activeTabId, setActiveTabId] = useState(tabs[0].id)

  // Window controls
  const handleMinimize = () => {
    setIsMinimized(true)
    setIsMaximized(false)
  }
  const handleMaximize = () => {
    setIsMaximized(!isMaximized)
    setIsMinimized(false)
  }
  const handleClose = () => {
    setIsVisible(false)
  }

  // Tab controls
  const addTab = useCallback(() => {
    const newTabId = `tab-${Date.now()}`
    const newTab = {
      id: newTabId,
      title: `New Tab ${tabs.length + 1}`,
      type: "text",
      content: `Content for New Tab ${tabs.length + 1}`,
    }
    setTabs((prevTabs) => [...prevTabs, newTab])
    setActiveTabId(newTabId)
  }, [tabs.length])

  const removeTab = useCallback(
    (idToRemove) => {
      if (tabs.length === 1) {
        alert("Cannot close the last tab!")
        return
      }
      const tabIndexToRemove = tabs.findIndex((tab) => tab.id === idToRemove)
      const newTabs = tabs.filter((tab) => tab.id !== idToRemove)
      setTabs(newTabs)

      if (activeTabId === idToRemove) {
        const newActiveIndex = Math.max(0, tabIndexToRemove - 1)
        setActiveTabId(newTabs[newActiveIndex].id)
      }
    },
    [tabs, activeTabId]
  )

  const handleTabClick = useCallback((id) => {
    setActiveTabId(id)
  }, [])

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0]

  if (!isVisible) return null

  return (
    <div
      className={`chrome-window ${isMaximized ? "maximized" : ""} ${isMinimized ? "minimized" : ""}`}
      style={{
        width: isMaximized ? "100vw" : "900px",
        height: isMaximized ? "100vh" : "600px",
        borderRadius: isMaximized ? "0" : "8px",
        top: isMaximized ? "0" : "50%",
        left: isMaximized ? "0" : "50%",
        transform: isMaximized ? "none" : "translate(-50%, -50%)",
        transition: "all 0.2s ease-in-out",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {isMinimized ? (
        <div className="minimized-bar">
          <span>Chrome Window</span>
          <button onClick={() => setIsMinimized(false)}>Restore</button>
        </div>
      ) : (
        <>
          {/* Row 1: Tabs + Window Controls */}
          <div className="chrome-header">
            <TabSection
              tabs={tabs}
              activeTabId={activeTabId}
              onTabClick={handleTabClick}
              onAddTab={addTab}
              onRemoveTab={removeTab}
            />
            <div className="window-controls ">
              <button className="control-button" onClick={handleMinimize}>
                <Minus size={12} />
              </button>
              <button className="control-button" onClick={handleMaximize}>
                {isMaximized ? <Copy size={12} /> : <Square size={12} />}
              </button>
              <button className="control-button" onClick={handleClose}>
                <X size={12} />
              </button>
            </div>
          </div>

          {/* Row 2: Navigation Bar */}
          <div className="navigation-bar flex items-center">
            <div className="nav-icons-left flex">
              <button className="nav-icon-button"><ArrowLeft size={16} /></button>
              <button className="nav-icon-button"><ArrowRight size={16} /></button>
              <button className="nav-icon-button"><RotateCw size={16} /></button>
            </div>
           <SearchBar/>
            <div className="nav-icons-right">
              <button className="nav-icon-button"><Puzzle size={16} /></button>
              <div className="seprater"></div>
              <button className="nav-icon-button"><UserCircle size={16}/></button>
              <button className="nav-icon-button" onClick={() => setShowMenu(!showMenu)}>
                <MoreVertical size={16} />
              </button>
              {showMenu && <VerticalMenu onClose={() => setShowMenu(false)} />}
            </div>
          </div>

          {/* Row 3: Page Content */}
            <div class="top-bar">
  <div class="top-links">
    <a href="#">Gmail</a>
    <a href="#">Images</a>
  </div>
  <div class="top-icons">
    <button class="icon-btn">
    <FlaskConical size={18}/>
    </button>
    <button class="icon-btn grid-icon">
      <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="5" cy="5" r="2"/>
        <circle cx="12" cy="5" r="2"/>
        <circle cx="19" cy="5" r="2"/>
        <circle cx="5" cy="12" r="2"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="19" cy="12" r="2"/>
        <circle cx="5" cy="19" r="2"/>
        <circle cx="12" cy="19" r="2"/>
        <circle cx="19" cy="19" r="2"/>
      </svg>
    </button>
  </div>
</div>
          <div className="chrome-content flex-1 overflow-auto">
            
            <ChromeContent activeTab={activeTab} />
          </div>
           <button className="customize-chrome-button">
          <Pencil size={14} /> Customize Chrome
        </button>
        </>
      )}
    </div>
  )
}
