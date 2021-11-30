import React from "react"
import Seo from "../../components/seo"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import "react-responsive-carousel/lib/styles/carousel.min.css"
import { Carousel } from "react-responsive-carousel"
import ReactMarkdown from "react-markdown"
import DescriptionComponent from "../../components/DescriptionComponent"
import ToolsComponent from "../../components/ToolsComponent"

const projectTemplate = ({ data }) => {
  const projectData = data.strapiProject
  return (
    <>
      <Seo title={projectData.slug} />
      <div className="page-content post-template single-project">
        <header className="upper-content">
          <div className="header-content">
            <h1>{projectData.title}</h1>
          </div>
        </header>
        <main className="lower-content">
          <Carousel showArrows="true" showThumbs="false">
            {projectData.images.map((image, index) => {
              const sliderImage = getImage(image.localFile)
              return (
                <div key={index}>
                  <GatsbyImage image={sliderImage} alt="" />
                </div>
              )
            })}
          </Carousel>
          <div className="divided-content">
            <aside className="quickfacts">
              <div className="designed">
                <h3>Designed with</h3>
                <div className="logo-wrapper">
                  {projectData.design_tools.map((tool, index) => {
                    return <ToolsComponent data={tool} key={index} />
                  })}
                </div>
              </div>
              <div className="built">
                <h3>Built with</h3>
                <div className="logo-wrapper">
                  {projectData.build_tools.map((tool, index) => {
                    return <ToolsComponent data={tool} key={index} />
                  })}
                </div>
              </div>
            </aside>
            <div className="main-description">
              {projectData.description && (
                <div className="only-rich-text">
                  <ReactMarkdown children={projectData.description} />
                </div>
              )}
              {projectData.description_component.length > 0 && (
                <DescriptionComponent
                  data={projectData.description_component}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default projectTemplate

export const query = graphql`
  query ($id: String) {
    strapiProject(id: { eq: $id }) {
      title
      slug
      exerpt
      description
      design_tools {
        iconify_icon
        title
      }
      build_tools {
        iconify_icon
        title
      }
      cover {
        localFile {
          childImageSharp {
            gatsbyImageData(sizes: "", placeholder: BLURRED)
          }
        }
        alternativeText
      }
      images {
        localFile {
          childImageSharp {
            gatsbyImageData(sizes: "", placeholder: BLURRED)
          }
        }
        alternativeText
      }
      description_component {
        description
        image {
          localFile {
            childImageSharp {
              gatsbyImageData(sizes: "", placeholder: BLURRED)
            }
          }
          alternativeText
        }
        image_cards
        image_carousel
        image_floated
      }
    }
  }
`
