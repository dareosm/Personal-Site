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
  // console.log(data)
  return (
    <div
      className="hero-component-container"
      style={{
        gridColumnEnd: `span ${getImageSize(imageData.width)}`,
        gridRowEnd: `span ${getImageSize(imageData.height)}`,
      }}
    >
      <GatsbyImage image={imageData} alt="" />
      {data.video_link && <img src={data.video_link} alt="" />}
    </div>
  )
}

export default HeroComponent
