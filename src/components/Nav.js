import React, { useEffect, useRef, useState } from "react"
import { Link } from "gatsby"
import cloudsBg from "../assets/cloud-bg.png"
import cloudsFore from "../assets/cloud-fore.png"

const Nav = ({ setNavRef, setDarkMode, darkMode }) => {
  const navRef = useRef(null)
  // console.log(clouds);
  useEffect(() => {
    setNavRef(navRef)
  }, [navRef])

  return (
    <nav ref={navRef}>
      <div
        className={`${darkMode ? "dark-theme-nav" : "light-theme-nav"} nav-bg`}
        style={{ backgroundColor: `${darkMode ? "#808080" : "#F3F3F3"}` }}
      >
        <div className="link-container">
          <ul className="links">
            <li>
              <Link to="/">
                <button>Home</button>
              </Link>
            </li>

            <li>
              <Link to="/projects">
                <button>Projects</button>
              </Link>
            </li>
            <li>
              <Link to="/experiments">
                <button>Experiments</button>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <button>Hire me</button>
              </Link>
            </li>
          </ul>

          <button
            className="toggle-button"
            onClick={() => {
              darkMode ? setDarkMode(false) : setDarkMode(true)
            }}
          >
            Toggle
          </button>
        </div>
      </div>
      <div className="clouds-container">
        <div
          className="clouds-fore clouds"
          style={{
            backgroundImage: `url(${cloudsFore})`,
            filter: `${darkMode ? "none" : "contrast(50%) brightness(190%)"}`,
            // maskImage: `url(${cloudsFore})`,
            // WebkitMaskImage: `url(${cloudsFore})`,
          }}
        ></div>
        <div
          className="clouds-bg clouds"
          style={{
            backgroundImage: `url(${cloudsBg})`,
            filter: `${darkMode ? "none" : "invert(0.7)"}`,
            // maskImage: `url(${cloudsBg})`,
            // WebkitMaskImage: `url(${cloudsBg})`,
          }}
        ></div>
      </div>
    </nav>
  )
}

export default Nav
