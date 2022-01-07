import React from "react"
import ProjectItem from "../components/ProjectItem"
import Seo from "../components/seo"
import { graphql } from "gatsby"

const Projects = ({ data }) => {
  return (
    <>
      <Seo
        title="Projects"
        description="From the drawing board to the keyboard, my projects are what highlight my skills as a developer and designer. See what I have built for others."
      />
      <div className="page-content">
        <header className="upper-content">
          <div className="header-content">
            <h1>Projects</h1>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic
              delectus a velit nisi asperiores quod nemo, impedit ut ex, alias
              voluptas esse laborum repellat dolorem eaque deserunt rerum!
              Voluptate, nobis.
            </p>
          </div>
        </header>
        <main className="lower-content">
          {data.allStrapiProject.nodes.map((item, index) => {
            return <ProjectItem data={item} key={index} />
          })}
        </main>
      </div>
    </>
  )
}

export default Projects

export const query = graphql`
  query projectListQuery {
    allStrapiProject {
      nodes {
        title
        exerpt
        projectPath: gatsbyPath(filePath: "/projects/{strapiProject.slug}")
        cover {
          localFile {
            childImageSharp {
              gatsbyImageData
            }
          }
        }
      }
    }
  }
`
