import { Link } from "gatsby"
import React, { useEffect, useRef } from "react"
import Seo from "../components/seo"
import { useDebouncedCallback } from "use-debounce"
import { useStaticQuery, graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import ReactMarkdown from "react-markdown"

const Index = ({ setButtonState, setHireButtonSize, location }) => {
  const buttonRef = useRef(null)

  const data = useStaticQuery(graphql`
    query HomeQuery {
      strapiHomepage {
        hero_headline
        hero_subheadline
        body
        hero {
          localFile {
            childImageSharp {
              gatsbyImageData(sizes: "", placeholder: BLURRED)
            }
          }
        }
      }
    }
  `)

  const strapiData = data.strapiHomepage
  const heroImage = getImage(strapiData.hero.localFile)
  const writtenContent = strapiData.body
  const heroHeadline = strapiData.hero_headline
  const heroSubHeadline = strapiData.hero_subheadline

  const resizeHandler = useDebouncedCallback(() => {
    setHireButtonSize(buttonRef.current.getBoundingClientRect())
  }, 200)

  useEffect(() => {
    window.addEventListener("resize", resizeHandler)
    resizeHandler()
    return () => {
      window.removeEventListener("resize", resizeHandler)
    }
  }, [location])

  return (
    <>
      <Seo title="home" />
      <div className="buttonWrapper">
        <div className="buttonContainer">
          <Link to="/contact">
            <button
              className="hero-button"
              ref={buttonRef}
              onMouseEnter={() => {
                setButtonState(true)
              }}
              onMouseLeave={() => {
                setButtonState(false)
              }}
              onClick={() => {
                setButtonState(false)
              }}
            >
              HIRE ME
            </button>
          </Link>
        </div>
      </div>

      <div className="home">
        <div className="hero">
          <div className="hero-text">
            <h1>{heroHeadline}</h1>
            <h3>{heroSubHeadline}</h3>
          </div>
          <GatsbyImage className={heroImage} image={heroImage} alt="" />
        </div>

        <main className="content">
          <ReactMarkdown children={writtenContent} />
        </main>
      </div>
    </>
  )
}

export default Index
