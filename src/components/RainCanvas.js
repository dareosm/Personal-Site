import React, { useLayoutEffect, useRef, useState, useEffect } from "react"
import { isDesktop } from "react-device-detect"
import { useDebouncedCallback } from "use-debounce"

const RainCanvas = ({ pageRef, buttonSize, location, navRef, darkMode }) => {
  const rainCanvasRef = useRef(null)
  // const [scannedCanvas, setScannedCanvas] = useState(null)
  const [canvasRain, setCanvasRain] = useState(null)
  const [ctx, setCtx] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const [particleArray, setParticleArray] = useState([])
  const [rainParticleNum, setRainParticleNum] = useState(0)
  const [rainIncreaseInterval, setRainIncreaseInterval] = useState(null)
  const [rainDecreaseInterval, setRainDecreaseInterval] = useState(null)
  const [animationFrame, setAnimationFrame] = useState(null)
  // const [buttonSizeState, setButtonSizeState] = useState(null)
  const [mouseStateParticleArray, setMouseStateParticleArray] = useState([])
  // let textPixelSize = 3
  // let textPixelArray = []
  // let rainParticleNum = 1
  // let mouseParticleNum = 50
  // let mouseParticleArray = []
  let rainParticleArray = []
  let animation
  let buttonState = undefined
  let rainIncrease
  let rainDecrease

  const mouse = {
    x: undefined,
    y: undefined,
  }

  class RainParticle {
    constructor(x, y, buttonState, buttonSize) {
      this.x = x
      this.y = y
      this.size = Math.random() * 2 + 3
      this.weight = Math.random() * 4 + 9
      this.directionX = 0.1
      this.onceThrough = false
      this.touched = false
      this.buttonState = buttonState
      if (buttonSize) {
        this.buttonX = buttonSize.x
        this.buttonY = buttonSize.y
        this.buttonWidth = buttonSize.width
      }
    }
    rebound() {
      if (this.y >= pageRef.current.clientHeight - this.size) {
        if (!this.onceThrough) this.onceThrough = true
        this.weight = 0 + Math.random() * -1 - 1
        if (!this.touched) {
          let rebound = Math.random()
          // this.size -= 1;

          rebound <= 0.5
            ? (this.directionX = 0 + Math.random() * -0.5 - 0.6)
            : (this.directionX = 0 + Math.random() * 0.5 + 0.6)
          this.touched = true
        }
      }
    }
    hasRebounded() {
      if (this.onceThrough) {
        this.size -= 0.3
      }
    }
    respawn() {
      if (this.size <= 0) {
        if (this.onceThrough) this.onceThrough = false
        this.size = Math.random() * 2 + 3
        this.y = 0 + this.size
        this.x = Math.random() * canvasRain.width - 20
        this.weight = Math.random() * 4 + 9
        this.directionX = 0.1
        this.touched = false
        // this.buttonState = buttonState;
      }
    }
    buttonCollide() {
      if (
        this.buttonState &&
        this.y >= this.buttonY - this.size &&
        this.y <= this.buttonY + 50 &&
        this.x >= this.buttonX &&
        this.x <= this.buttonX + this.buttonWidth
      ) {
        if (!this.onceThrough) this.onceThrough = true
        this.weight = 0 + Math.random() * -1 - 1
        if (!this.touched) {
          let rebound = Math.random()
          // this.size -= 1;
          rebound <= 0.5
            ? (this.directionX = 0 + Math.random() * -0.5 - 0.6)
            : (this.directionX = 0 + Math.random() * 0.5 + 0.6)
          this.touched = true
          this.hasRebounded()
          this.respawn()
        }
      }
    }
    update() {
      this.weight += 0.01
      this.y += this.weight
      this.x += this.directionX

      this.rebound()
      this.hasRebounded()
      this.buttonCollide()
      this.respawn()
    }

    draw() {
      ctx.fillStyle = "#007d9d"
      ctx.beginPath()

      ctx.fillRect(this.x, this.y, this.size, this.size + 1)
      // ctx.fill();
    }
  }

  class MouseParticle extends RainParticle {
    constructor(x, y, buttonState, buttonSize) {
      super(x, y, buttonState, buttonSize)
    }
    removeParticle() {
      if (this.size <= 0.3) {
        this.size = 0
      }
    }

    update() {
      this.weight += 0.01
      this.y += this.weight
      this.x += this.directionX

      this.rebound()
      this.hasRebounded()
      this.buttonCollide()
      this.removeParticle()
    }

    draw() {
      ctx.fillStyle = "blue"
      ctx.beginPath()
      ctx.fillRect(this.x, this.y, this.size, this.size)
    }
  }

  const initParticles = () => {
    for (let i = 0; i < rainParticleNum; i++) {
      rainParticleArray.push(
        new RainParticle(
          Math.random() * canvasRain.width,
          Math.random() * -canvasRain.height,
          buttonState,
          buttonSize
        )
      )
    }

    // for (let i = 0; i < mouseParticleNum; i++) {
    //   mouseParticleArray.push(new MouseParticle(mouse.x, mouse.y))
    // }
    // console.log("particles initialized")
    // console.log(mouseParticleArray.length)
  }

  const increaseRain = () => {
    let particleNum = rainParticleNum
    let tempRainArray = particleArray
    let particleLimit
    window.innerWidth < 800 ? (particleLimit = 40) : (particleLimit = 130)
    clearInterval(rainDecreaseInterval)
    const increaseInterval = setInterval(() => {
      // console.log(particleLimit)
      if (particleNum >= particleLimit) {
        clearInterval(increaseInterval)
      }
      // setRainParticleNum(particleNum + 1)
      // console.log(buttonSizeState)
      // console.log(canvasRain.height, pageRef.current.clientHeight)
      setRainParticleNum(particleNum++)
      tempRainArray.push(
        new RainParticle(
          Math.random() * canvasRain.width,
          Math.random() * -canvasRain.height,
          buttonState,
          buttonSize
        )
      )
      // console.log(rainParticleArray)
      setParticleArray([...tempRainArray])
      // reinitParticles()
      // console.log(rainParticleArray.at(-1))
    }, 300)
    setRainIncreaseInterval(increaseInterval)
  }

  const decreaseRain = () => {
    let particleNum = rainParticleNum
    let tempRainArray = particleArray
    clearInterval(rainIncreaseInterval)
    const decreaseInterval = setInterval(() => {
      if (particleNum <= 0) {
        clearInterval(decreaseInterval)
        cancelAnimationFrame(animation)
      }
      // setRainParticleNum((particleNum -= 10))
      // console.log(buttonSizeState)
      setRainParticleNum(particleNum--)
      // console.log("decreaseRain: ", tempRainArray.length)
      tempRainArray.pop()

      setParticleArray([...tempRainArray])
      // rainParticleArray = particleArray.filter(item => {
      //   if (item) {
      //     item.onceThrough = false
      //   }
      // })
      // console.log(rainParticleNum)
      // console.log(rainParticleArray)
      // setParticleArray([])
      // reinitParticles()
      // console.log(rainParticleArray.at(-1))
    }, 100)
    setRainDecreaseInterval(decreaseInterval)
  }

  const scrollAdjustButtonSize = () => {
    if (buttonSize) {
      // console.log(window.scrollY)
      buttonSize.y = buttonSize.y + window.scrollY
    }
  }

  const reinitParticles = () => {
    // console.log("reinit ", buttonSize, buttonState, particleArray.length)
    // console.log("reinit ", isHomepage())
    rainParticleArray = particleArray.map(item => {
      // rainParticleArray[index].buttonState = buttonState
      if (item) {
        item.buttonState = isHomepage()
        if (buttonSize) {
          item.buttonX = buttonSize.x
          item.buttonY = buttonSize.y
          item.buttonWidth = buttonSize.width
        }
      }

      // return item
    })

    // console.log(mouseParticleArray)
    // mouseParticleArray = mouseStateParticleArray.map(item => {
    //   item.buttonState = buttonState
    //   if (buttonSize) {
    //     item.buttonX = buttonSize.x
    //     item.buttonY = buttonSize.y
    //     item.buttonWidth = buttonSize.width
    //   }

    //   return item
    // })

    // mouseParticleArray.map((item, index) => {
    //   let value = mouseParticleArray[index]
    //   value.buttonState = buttonState
    //   if (buttonSize) {
    //     value.buttonX = buttonSize.x
    //     value.buttonY = buttonSize.y
    //     value.buttonWidth = buttonSize.width
    //   }
    // })
    // for (let i = 0; i < rainParticleNum; i++) {
    //   rainParticleArray.push(
    //     new RainParticle(, buttonState)
    //   );
    // }
    // console.log("particles reinitialized")
    // console.log(rainParticleArray[0])
  }

  const createMouseParticles = () => {
    if (mouse.y <= 120) {
      let mouseParticleArray = new Array.push(
        new MouseParticle(
          mouse.x + Math.random() * 50 - 25,
          mouse.y,
          buttonState,
          buttonSize
        )
      )
      setMouseStateParticleArray([...mouseParticleArray])
    }
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvasRain.width, pageRef.current.clientHeight)
    // textPixelArray.forEach((item) => {
    //   item.draw();
    // });
    // for (let i = 0; i < textPixelArray.length; i++) {
    //   textPixelArray[i].draw();
    // }
    // textPixelArray.forEach((item) => {
    //   item.draw();
    // });

    // console.log(rainParticleArray.length)
    particleArray.forEach(item => {
      item.update()
      // item.update();
      item.draw()
    })

    mouseStateParticleArray.forEach(item => {
      item.draw()
      // item.update();
      item.update()
    })

    // for (let i = 0; i < rainParticleArray.length; i++) {
    //   rainParticleArray[i].update();
    //   rainParticleArray[i].draw();
    // }
    animation = requestAnimationFrame(animate)
    setAnimationFrame(animation)
  }

  const isHomepage = () => {
    if (location) {
      return location.pathname === "/"
    }

    // return true;
  }

  const resizeCanvas = () => {
    rainCanvasRef.current.width = window.innerWidth
    if (pageRef.current) {
      rainCanvasRef.current.height = pageRef.current.clientHeight
      console.log(pageRef.current.clientHeight)
    }
  }

  const resizeHandler = useDebouncedCallback(() => {
    // canvasRain.width = window.innerWidth
    // canvasRain.height = pageRef.current.clientHeight
    resizeCanvas()
    setCanvasRain(previousState => ({
      ...previousState,
      width: window.innerWidth,
      height: pageRef.current.clientHeight,
    }))

    reinitParticles()

    // console.log(textPixelArray.length);
    // initRainCanvas();
  }, 500)

  const filterMouseArray = array => {
    return array.filter(item => item.size != 0)
  }

  const mouseHandler = e => {
    let tempMouseParticleArray = mouseStateParticleArray
    // console.log(tempMouseParticleArray.length)
    mouse.x = e.clientX
    mouse.y = e.clientY
    setMouseStateParticleArray([...filterMouseArray(tempMouseParticleArray)])

    // initMouseParticles()
    // console.log(mouseParticleArray)
  }

  const mouseLeaveHandler = e => {
    let tempMouseParticleArray = mouseStateParticleArray
    setMouseStateParticleArray([...filterMouseArray(tempMouseParticleArray)])
    mouse.x = undefined
    mouse.y = undefined
  }

  // const isDesktop = () => {
  //   console.log(window.innerWidth)
  //   if (window.innerWidth <= 768) {
  //     return false
  //   } else if (window.innerWidth > 768) {
  //     return true
  //   }
  // }

  useLayoutEffect(() => {
    // console.log("isDesktop", isDesktop)
    if (ctx) {
      if (darkMode) {
        increaseRain()
        createMouseParticles()
      } else {
        decreaseRain()
      }
    }
  }, [ctx, darkMode])

  useLayoutEffect(() => {
    if (ctx) {
      if (navRef && darkMode) {
        createMouseParticles()
      }
    }
    return () => {
      // navRef.current.removeEventListener("mousemove", e => {
      //   mouseHandler(e)
      // })
    }
  }, [ctx, navRef, darkMode])

  useEffect(() => {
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
  }, [resizeHandler])

  // useEffect(() => {
  //   if (particleArray) {
  //     console.log(buttonSize, particleArray.length)
  //     reinitParticles()
  //   }
  // }, [particleArray])

  useLayoutEffect(() => {
    if (rainCanvasRef && !loaded) {
      const rainCanvas = rainCanvasRef.current
      // console.log(canvasRain);

      setCanvasRain(rainCanvas)
      setCtx(rainCanvas.getContext("2d"))
      // console.log(ctx);
    }
    if (canvasRain) {
      // initRainCanvas();
      // rainParticleArray = [];
      // console.log(rainParticleArray.length);
      // cancelAnimationFrame(animation);
      // console.log(buttonSize)
      // resizeHandler()
      // console.log(buttonState)
    }

    // if (isHomepage() && scannedCanvas) {
    //   initPixels();
    //   console.log(
    //     "Pixels:",
    //     textPixelArray.length,
    //     " | Particles: ",
    //     rainParticleArray.length
    //   );
    //   console.log(textPixelArray);

    //   console.log(pageRef);
    // }
    if (ctx && !loaded) {
      // ctx.clearRect(0, 0, canvasRain.width, canvasRain.height);
      setLoaded(true)
      initParticles()
      setParticleArray(rainParticleArray)
      animate()
      if (navRef) {
        navRef.current.addEventListener("mousemove", e => mouseHandler(e))
        navRef.current.addEventListener("mouseleave", e => mouseLeaveHandler(e))
      }
      // console.log(buttonSize, buttonState)
      // increaseRain()
      // if (particleArray) {
      //   console.log(particleArray.length);
      // }
    }

    // console.log(buttonState);
    // console.log(buttonSize)
  }, [ctx, location, loaded])

  useLayoutEffect(() => {
    if (loaded) {
      // setParticleArray(rainParticleArray);
      // window.cancelAnimationFrame(animation);
      // console.log(particleArray.length)
      //canvasRain.height has correct values here
      cancelAnimationFrame(animationFrame)
      reinitParticles()
      animate()

      // initParticles();
      // console.log(rainParticleArray.length);
      // animate();
    }
  }, [particleArray, canvasRain])

  useLayoutEffect(() => {
    if (loaded) {
      // canvasRain.height is one update behind current page
      scrollAdjustButtonSize()
      reinitParticles()
    }
  }, [location, buttonSize])
  useLayoutEffect(() => {
    resizeCanvas()
  }, [location])

  return (
    <canvas
      ref={rainCanvasRef}
      style={{ position: "absolute", zIndex: "1" }}
    ></canvas>
  )
}

export default RainCanvas
