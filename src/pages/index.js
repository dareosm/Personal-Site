import { Link } from "gatsby"
import React, { useEffect, useState, useLayoutEffect, useRef } from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import { useDebouncedCallback } from "use-debounce"
import { useStaticQuery, graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import ReactMarkdown from "react-markdown"

const Index = ({ setButtonState, setHireButtonSize, location }) => {
  const buttonCanvasRef = React.useRef(null)
  const buttonRef = useRef(null)
  // const [particlesState, setParticlesState] = useState([])
  const [canvasSize, setCanvasSize] = useState(null)
  const [buttonCtx, setButtonCtx] = useState(null)
  // const [buttonSize, setButtonSize] = useState(null)
  // const [buttonPixels, setButtonPixels] = useState(null)
  const [animateButton, setAnimateButton] = useState(false)
  let animationTimeout
  let buttonAnimation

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

  const heroImage = getImage(data.strapiHomepage.hero.localFile)
  const writtenContent = data.strapiHomepage.body
  // const canvas = buttonCanvasRef.current;
  // setCanvasSize(canvas.getBoundingClientRect());
  // const buttonMeasurements = buttonRef.current.getBoundingClientRect();
  let particles = []
  // let particleNumber = 100;

  class Particle {
    constructor(x, y) {
      this.x = x
      this.y = y
      this.size = 8
      this.weight = Math.random() * 1 + 1
      // this.directionX = Math.random() * 2;
    }
    update() {
      this.y += this.weight
      // if (this.size >= 0.3) this.size -= 0.2;
    }
    draw() {
      // console.log(buttonCtx);
      // console.log("x:", this.x, "|", "y:", this.y, "|", this.size);
      buttonCtx.beginPath()
      // buttonCtx.fillStyle = "#222";
      buttonCtx.fillStyle = "white"
      buttonCtx.fillRect(this.x, this.y, this.size, this.size)
      buttonCtx.fill()
    }
  }

  const createParticle = () => {
    // console.log(buttonRef.current.getBoundingClientRect());
    // console.log(buttonSize);
    // let buttonWidth = Math.floor(buttonSize.width);
    // let buttonHeight = Math.floor(buttonSize.height - 10);
    // for (let x = 0; x < buttonWidth; x++) {
    //   if (x % 7 === 0) {
    //     for (let y = 0; y < buttonHeight; y++) {
    //       if (y % 7 === 0) {
    //         particles.push(new Particle(x, y));
    //       }
    //     }
    //   }
    // }
    // particles.push(new Particle(x, y, size));
    // setParticles([...particles, new Particle(x, y, size)]);
    // particles.push(new Particle(x, y, size));
  }

  const handleParticles = () => {
    // createParticles();
    // console.log(particles);
    // console.log(buttonCtx, "handle particles");
    // console.log("before", particles.length);
    // particles = particles.filter((item) => item.size > 0.5);
    // console.log("after", particles.length);
    // if (particles.length <= 0) {
    //   particles = particlesState;
    // }

    particles.forEach(item => {
      // console.log(item);
      item.update()
      item.draw()
    })
    // console.log(particles);

    // console.log(particles);

    // particles = particles.filter((item) => item.size > 0.5);
  }

  const resetParticles = () => {}

  const handleAnimateButton = () => {
    buttonCtx.clearRect(0, 0, canvasSize.width, canvasSize.height)
    // console.log(animateButton);
    // createParticle();
    handleParticles()
    // console.log(particles.length);
    buttonAnimation = requestAnimationFrame(handleAnimateButton)
  }

  const resizeHandler = useDebouncedCallback(() => {
    setHireButtonSize(buttonRef.current.getBoundingClientRect())
    // console.log(textPixelArray.length);
    // initRainCanvas();
  }, 200)

  useEffect(() => {
    // let animationId;
    // buttonCanvasRef.current.getContext("2d");
    // buttonRef.current.getBoundingClientRect();
    // console.log(buttonMeasurements);

    // const render = (buttonCtx, buttonMeasurements) => {
    //   createParticle(buttonMeasurements);
    //   handleParticles(buttonCtx);
    //   animationId = window.requestAnimationFrame(render);
    // };
    // render(
    //   buttonCanvasRef.current.getContext("2d"),
    //   buttonRef.current.getBoundingClientRect()
    // );
    // const canvas = buttonCanvasRef.current;
    // setButtonCtx(canvas.getContext("2d"));
    // const canvasSize = ;
    // setCanvasSize(canvas.getBoundingClientRect());
    // setButtonSize(buttonRef.current.getBoundingClientRect());
    // console.log("set");
    // console.log(buttonSize);
    window.addEventListener("resize", resizeHandler)
    resizeHandler()

    // console.log("Pixels:", textPixelArray.length);
    // if (isHomepage() && scannedCanvas) {
    //   initPixels();
    //   console.log(
    //     "Pixels:",
    //     textPixelArray.length,
    //     " | Particles: ",
    //     rainParticleArray.length
    //   );
    // }
    return () => {
      window.removeEventListener("resize", resizeHandler)
    }

    // console.log(buttonRef.current.getBoundingClientRect())

    if (buttonCtx) {
    }

    if (canvasSize) {
      // buttonCtx.clearRect(0, 0, canvasSize.width, canvasSize.height);
      // locations.forEach((location) => draw(buttonCtx, location));
    }

    return () => {
      // window.cancelAnimationFrame(animationId);
      // cancelAnimationFrame(buttonAnimation);
    }
  }, [location])

  useLayoutEffect(() => {
    // if (buttonSize) {
    //   // console.log(buttonSize);
    //   setButtonPixels((buttonSize.width * buttonSize.height) / 10);
    //   createParticle();
    //   handleParticles();
    // }

    //
    // setParticlesState(particles);
    if (!animateButton) {
      animationTimeout = setTimeout(() => {
        cancelAnimationFrame(buttonAnimation)
      }, 1000)
    }
    if (animateButton) {
      handleAnimateButton()
      clearTimeout(animationTimeout)
    }
    // console.log("rerender", animateButton);
  })

  // function draw(ctx, location) {
  //   ctx.beginPath();
  //   ctx.fillStyle = "white";
  //   ctx.fillRect(location.x, location.y, 10, 10);
  //   // console.log(location.x, location.y);
  //   ctx.fill();
  // }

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
                // console.log(buttonSize);
                // console.log("enter");
                // setAnimateButton(true);
                // console.log(particles.length, particlesState.length);
                // animateButton();
              }}
              onMouseLeave={() => {
                setButtonState(false)
                // setAnimateButton(false);
                // console.log(particles.length, particlesState.length);
                // console.log("leave");
                // buttonCtx.clearRect(
                //   0,
                //   0,
                //   canvasSize.width,
                //   canvasSize.height
                // );
              }}
              onClick={() => {
                setButtonState(false)
              }}
            >
              HIRE ME
            </button>
          </Link>
          {/* <canvas
            className="heroButtonCanvas"
            ref={buttonCanvasRef}
            width="200"
            height="130"
            onClick={e => {
              const newLocation = {
                x: e.clientX - canvasSize.x,
                y: e.clientY - canvasSize.y,
              }
              console.log(newLocation);
              setLocations([...locations, newLocation]);
              draw(ctx, newLocation);
            }}
          ></canvas> */}
        </div>
      </div>

      <div className="home">
        <div className="hero">
          <div className="hero-text">
            <h1>Dareos Meyer</h1>
            <h3>Programmer, Designer, Writer</h3>
          </div>
          <GatsbyImage className={heroImage} image={heroImage} alt="" />

          {/* <img src={data.strapiHomepage.hero.localFile.publicURL} alt="" /> */}

          {/* <Link to="/contact">
          <button className="hero-button">Hire Me</button>
        </Link> */}
        </div>

        <main className="content">
          <ReactMarkdown children={data.strapiHomepage.body} />
          {/* <div>
            <h1>Hello!</h1>
            <p>Welcome to my pixel of the Internet.</p>
            <p>
              Here I keep examples of my creative projects for easy public
              reference. Take a look around and see if anything catches your
              eye.
            </p>
            <p>
              I am always open to new projects so send me a message if you have
              one.
            </p>
            <hr />
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore,
              odio, deleniti praesentium sapiente quisquam cum magnam sunt
            </p>
            <p>
              cupiditate, similique voluptates consectetur fugiat animi expedita
              ipsa error possimus ullam facere incidunt.
            </p>
            <hr />
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore,
              odio, deleniti praesentium sapiente quisquam cum magnam sunt
              cupiditate
            </p>
            <p>
              similique voluptates consectetur fugiat animi expedita ipsa error
              possimus ullam facere incidunt.
            </p>
          </div>
          <div className="about">
            <h2>A little about me</h2>
            <p>
              I am a freelance web developer, graphic designer, UI designer and
              a writer (like right now). I wasn't always like this, I used to
              want to be a lawyer. Luckily, that did not work out, I don't think
              I could have handled all the jokes. Instead, I can now apply my
              creativity to insuring that brands maximize their user conversion.
            </p>
          </div> */}
        </main>
      </div>
    </>
  )
}

export default Index
