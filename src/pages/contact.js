import React from "react"
import { useStaticQuery, graphql } from "gatsby"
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
        seo {
          metaTitle
          metaDescription
          preventIndexing
          sharedImage {
            alt
            media {
              url
            }
          }
        }
      }
    }
  `)

  const strapiSeo = data.strapiContact.seo
  return (
    <>
      <Seo
        title={strapiSeo.metaTitle}
        description={strapiSeo.metaDescription}
        image={strapiSeo.sharedImage.media.url}
        imageAlt={strapiSeo.sharedImage.alt}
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
