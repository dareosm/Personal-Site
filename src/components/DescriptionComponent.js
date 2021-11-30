import React from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import ReactMarkdown from "react-markdown"
import { Carousel } from "react-responsive-carousel"

const descriptionComponent = ({ data }) => {
  return data.map((component, index) => {
    return (
      <div className="component-content" key={index}>
        {component.image !== "undefined" && component.image_cards && (
          <div className="image-cards">
            {component.image.map((image, index) => {
              return (
                <GatsbyImage
                  image={getImage(image.localFile)}
                  alt={image.alternativeText}
                  className="description-image"
                  key={index}
                />
              )
            })}
          </div>
        )}
        {component.image !== "undefined" &&
          component.image_floated &&
          component.image.map((image, index) => {
            return (
              <GatsbyImage
                image={getImage(image.localFile)}
                alt={image.alternativeText}
                className="description-image image-floated"
                key={index}
              />
            )
          })}
        {component.image !== "undefined" && component.image_carousel && (
          <Carousel
            className="image-carousel"
            autoPlay="true"
            infiniteLoop="true"
            stopOnHover="true"
            showThumbs="false"
          >
            {component.image.map((image, index) => {
              return (
                <GatsbyImage
                  image={getImage(image.localFile)}
                  alt={image.alternativeText}
                  className="description-image"
                  key={index}
                />
              )
            })}
          </Carousel>
        )}

        {component.image !== "undefined" &&
          !component.image_floated &&
          !component.image_cards &&
          !component.image_carousel &&
          component.image.map((image, index) => {
            return (
              <GatsbyImage
                image={getImage(image.localFile)}
                alt={image.alternativeText}
                className="description-image"
                key={index}
              />
            )
          })}
        {component.description && (
          <ReactMarkdown children={component.description} />
        )}
      </div>
    )
  })
}

export default descriptionComponent
