import React from "react"
// import linkedIn from "../assets/linkedin.png"
// import dribbble from "../assets/dribbble.png"
// import email from "../assets/email.png"
// import codepen from "../assets/codepen.png"
// import gitlab from "../assets/gitlab.png"
import { Link, useStaticQuery, graphql } from "gatsby"
import Seo from "../components/seo"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const Contact = () => {
  const data = useStaticQuery(graphql`
    query ContactQuery {
      strapiContact {
        body
        socials {
          title
          url
          logo {
            localFile {
              childImageSharp {
                gatsbyImageData(width: 200)
              }
            }
          }
        }
      }
    }
  `)
  return (
    <>
      <Seo title="contact" />
      <div className="page-content">
        <header className="upper-content">
          <div className="header-content">
            <h1>Contact</h1>
            <p>{data.strapiContact.body}</p>
          </div>
        </header>
        <main className="lower-content">
          <div className="contact-container">
            <div className="icon"></div>
            <ul className="social-links">
              {data.strapiContact.socials.map((item, index) => {
                const image = getImage(item.logo.localFile)
                return (
                  <a href={item.url} key={index}>
                    <li>
                      <GatsbyImage className="icon" image={image} alt="" />
                      <h3>{item.title}</h3>
                    </li>
                  </a>
                )
              })}
            </ul>
          </div>
        </main>
      </div>
    </>
  )
}

export default Contact
