import React from "react"
import { Link } from "gatsby"
import pixelFrame from "../assets/pixel-frame-square.png"
import { getImage, GatsbyImage } from "gatsby-plugin-image"

const ExperimentItem = ({ data }) => {
  return (
    <div
      style={{
        maskImage: `url(${pixelFrame})`,
        WebkitMaskImage: `url(${pixelFrame})`,
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    >
      <GatsbyImage image={getImage(data.cover.localFile)} />
      <Link to={data.experimentPath}>
        <div className="title-wrapper">
          <h4>{data.title}</h4>
        </div>
      </Link>
    </div>
  )
}

export default ExperimentItem
