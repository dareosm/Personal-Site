import React from "react"
import { useStaticQuery, graphql } from "gatsby"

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
      </ul>
    </footer>
  )
}

export default Footer
