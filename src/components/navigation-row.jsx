"use client"

import React, { useState } from "react"
import AddressBar from "./address-bar"
import VerticalMenu from "./vertical-menu"
import { ArrowLeft, ArrowRight, RotateCw, Star, MoreVertical, Lock } from "lucide-react"

export default function NavigationRow() {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="navigation-bar flex items-center">
      {/* Left side icons */}
      <div className="nav-icons-left">
        <button className="nav-icon-button">
          <ArrowLeft size={16} />
        </button>
        <button className="nav-icon-button">
          <ArrowRight size={16} />
        </button>
        <button className="nav-icon-button">
          <Lock size={16}/>
        </button>
        <button className="nav-icon-button">
          <RotateCw size={16} />
        </button>
      </div>

      {/* Address Bar in middle */}
      <div className="flex-1">
        <AddressBar />
      </div>

      {/* Right side icons */}
      <div className="nav-icons-left">
        <button className="nav-icon-button">
          <Star size={16} />
        </button>
        <button className="nav-icon-button">
          <div className="puzzle-icon-placeholder"></div>
        </button>
        <button className="nav-icon-button" onClick={() => setShowMenu(!showMenu)}>
          <MoreVertical size={16} />
        </button>
        {showMenu && <VerticalMenu onClose={() => setShowMenu(false)} />}
      </div>
    </div>
  )
}
