import React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"

const Footer = () => {
  const data = useStaticQuery(graphql`
    query footerQuery {
      strapiFooter {
        links {
          title
          url
        }
      }
    }
  `)
  return (
    <footer>
      <ul>
        {data &&
          data.strapiFooter.links.map((item, index) => {
            return (
              <a href={item.url} key={index}>
                <li>{item.title}</li>
              </a>
            )
          })}
        {/* <Link to="#">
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
        </Link> */}
      </ul>
    </footer>
  )
}

export default Footer
