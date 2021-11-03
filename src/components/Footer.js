import React from "react"
import { Link } from "gatsby"

const Footer = () => {
  return (
    <footer>
      <ul>
        <Link to="#">
          <li>Dribbble</li>
        </Link>
        <li>
          <div className="seperator"></div>
        </li>
        <Link to="#">
          <li>GitLab</li>
        </Link>
        <li>
          <div className="seperator"></div>
        </li>
        <Link to="#">
          <li>LinkedIn</li>
        </Link>
      </ul>
    </footer>
  )
}

export default Footer
