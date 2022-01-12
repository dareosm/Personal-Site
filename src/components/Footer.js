import React from "react"
import { useStaticQuery, graphql } from "gatsby"

const Footer = ({ links }) => {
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
      {links && (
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
      )}
      <p>Copyright 2022 Dareos Meyer</p>
    </footer>
  )
}

export default Footer
