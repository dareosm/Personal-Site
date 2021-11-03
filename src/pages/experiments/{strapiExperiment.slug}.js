import React, { useState } from "react"
import Seo from "../../components/seo"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import ReactMarkdown from "react-markdown"
import parse from "html-react-parser"

// import MousePush from "../../assets/iframes/mouse-push/index.html"

const projectTemplate = ({ data }) => {
  const isSSR = typeof document === "undefined"
  /* we need to append the CodePen script only once  */
  let codePenScriptIsAppended = false
  const options = {
    replace: node => {
      if (
        node.name === "script" &&
        node.attribs &&
        node.attribs.src === "https://static.codepen.io/assets/embed/ei.js"
      ) {
        if (isSSR) {
          return
        }
        if (!codePenScriptIsAppended) {
          const script = document.createElement("script")
          script.src = node.attribs.src
          script.setAttribute("async", "")
          document.head.appendChild(script)
          codePenScriptIsAppended = true
        }
        return <React.Fragment />
      }
    },
  }
  return (
    <>
      <Seo title={data.strapiExperiment.slug} />
      <div className="page-content project-template">
        <header className="upper-content">
          <div className="header-content">
            <h1>{data.strapiExperiment.title}</h1>
          </div>
        </header>
        <main className="lower-content">
          <ReactMarkdown children={data.strapiExperiment.description} />

          <div className="embed">
            <div>
              {parse(
                `<p class="codepen" data-height="300" data-theme-id="dark" data-default-tab="html,result" data-slug-hash="RwgRQPe" data-user="dareosMyr" style="height: 300px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;">
  <span>See the Pen <a href="https://codepen.io/dareosMyr/pen/RwgRQPe">
  pixel rain - example</a> by Dareos Meyer (<a href="https://codepen.io/dareosMyr">@dareosMyr</a>)
  on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://cpwebassets.codepen.io/assets/embed/ei.js"></script>`,
                {
                  replace: node => {
                    console.log(node)
                    if (
                      node.name === "script" &&
                      node.attribs &&
                      node.attribs.src ===
                        "https://cpwebassets.codepen.io/assets/embed/ei.js"
                    ) {
                      if (isSSR) {
                        return
                      }
                      if (!codePenScriptIsAppended) {
                        const script = document.createElement("script")
                        script.src = node.attribs.src
                        script.setAttribute("async", "")
                        document.head.appendChild(script)
                        codePenScriptIsAppended = true
                      }
                      return <React.Fragment />
                    }
                  },
                }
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
    strapiExperiment(id: { eq: $id }) {
      title
      link
      description
    }
  }
`
