import React from "react"
// import linkedIn from "../assets/linkedin.png"
// import dribbble from "../assets/dribbble.png"
// import email from "../assets/email.png"
// import codepen from "../assets/codepen.png"
// import gitlab from "../assets/gitlab.png"
import { Link, useStaticQuery, graphql } from "gatsby"
import Seo from "../components/seo"
import { Icon } from "@iconify/react"

const Contact = () => {
  const data = useStaticQuery(graphql`
    query ContactQuery {
      strapiContact {
        body
        socials {
          title
          url
          iconify_icon
        }
      }
    }
  `)
  return (
    <>
      <Seo
        title="Contact"
        description="If you like my work and would like to work with me, get in contact and don't forget to check out my projects on other platforms!"
      />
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
                return (
                  <a href={item.url} key={index}>
                    <li>
                      <Icon
                        className="icon"
                        icon={item.iconify_icon}
                        width="45"
                      />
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
