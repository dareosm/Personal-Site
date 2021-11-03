import React from "react"
import ExperimentItem from "../components/ExperimentItem"
import Seo from "../components/seo"
import { StaticQuery, graphql } from "gatsby"

const Experiments = ({ data }) => {
  return (
    <>
      <Seo title="experiments" />
      <div className="page-content">
        <header className="upper-content">
          <div className="header-content">
            <h1>Experiments</h1>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic
              delectus a velit nisi asperiores quod nemo, impedit ut ex, alias
              voluptas esse laborum repellat dolorem eaque deserunt rerum!
              Voluptate, nobis.
            </p>
          </div>
        </header>
        <main className="lower-content">
          <div className="item-container">
            {data.allStrapiExperiment.nodes.map(item => {
              return <ExperimentItem data={item} />
            })}
          </div>
        </main>
      </div>
    </>
  )
}

export default Experiments

export const query = graphql`
  query experimentListQuery {
    allStrapiExperiment {
      nodes {
        title
        experimentPath: gatsbyPath(
          filePath: "/experiments/{strapiExperiment.slug}"
        )
        cover {
          localFile {
            childImageSharp {
              gatsbyImageData(width: 300, placeholder: BLURRED)
            }
          }
        }
      }
    }
  }
`
