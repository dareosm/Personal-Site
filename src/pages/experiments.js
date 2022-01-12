import React from "react"
import ExperimentItem from "../components/ExperimentItem"
import Seo from "../components/seo"
import { useStaticQuery, graphql } from "gatsby"

const Experiments = () => {
  const data = useStaticQuery(graphql`
    query experimentListQuery {
      strapiExperimentPage {
        description
      }
      allStrapiExperiment {
        nodes {
          title
          subtitle
          project_link
          video_link
          cover {
            localFile {
              childImageSharp {
                gatsbyImageData(width: 300)
              }
            }
          }
        }
      }
    }
  `)
  return (
    <>
      <Seo
        title="Experiments"
        description="As part of programming websites, I like to make little experiments to sharpen my skills and hopefully make something cool or interesting. Check them out!"
      />
      <div className="page-content">
        <header className="upper-content">
          <div className="header-content">
            <h1>Experiments</h1>
            <p>{data.strapiExperimentPage.description}</p>
          </div>
        </header>
        <main className="lower-content">
          <div className="item-container">
            {data.allStrapiExperiment.nodes.map((item, index) => {
              return <ExperimentItem data={item} key={index} />
            })}
          </div>
        </main>
      </div>
    </>
  )
}

export default Experiments
