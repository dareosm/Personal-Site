import React from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const HeroComponent = ({ data }) => {
  let imageData = null
  if (data.cover) {
    imageData = getImage(data.cover.localFile)
  }
  const getImageSize = image => {
    if (image > 300) {
      return 2
    }
    return 1
  }
  console.log(data.video_link)
  return (
    <div
      className="hero-component-container"
      style={{
        gridColumnEnd: `span ${getImageSize(imageData.width)}`,
        gridRowEnd: `span ${getImageSize(imageData.height)}`,
      }}
    >
      {data.has_gif ? (
        <img src={data.video_link} alt="" />
      ) : (
        <GatsbyImage image={imageData} alt="" />
      )}
    </div>
  )
}

export default HeroComponent
