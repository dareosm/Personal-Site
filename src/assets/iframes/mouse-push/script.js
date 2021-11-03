const canvas = document.querySelector(".canvas1")
const ctx = canvas.getContext("2d")

const image1 = new Image()
image1.src = "image3.png"
canvas.width = image1.width
canvas.height = image1.height

let numberOfParticles = 10000
let particlesArray = []

let mappedImage = []

const mouse = {
  x: undefined,
  y: undefined,
  radius: 100,
}

function calculateRelativeBrightness(red, green, blue) {
  return (
    Math.sqrt(red * red * 0.299 + green * green * 0.587 + blue * blue * 0.114) /
    100
  )
}

function mapImage(imageData) {
  for (let y = 0; y < canvas.height; y++) {
    let row = []
    for (let x = 0; x < canvas.width; x++) {
      const red = imageData.data[y * 4 * imageData.width + x * 4]
      const green = imageData.data[y * 4 * imageData.width + (x * 4 + 1)]
      const blue = imageData.data[y * 4 * imageData.width + (x * 4 + 2)]
      const brightness = calculateRelativeBrightness(red, green, blue)
      const rgb = `rgb(${red}, ${green}, ${blue})`
      const cell = [brightness, rgb]
      row.push(cell)
    }
    mappedImage.push(row)
  }
}

function connect() {
  let lineOpacity = 0
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dX = particlesArray[a].x - particlesArray[b].x
      let dY = particlesArray[a].y - particlesArray[b].y
      let distance = Math.sqrt(dX * dX + dY * dY)
      if (distance < 50) {
        lineOpacity = 1 - distance / 30
        ctx.strokeStyle = `rgba(255,255,255, ${lineOpacity})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y)
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y)
        ctx.stroke()
      }
    }
  }
}

class Particle {
  constructor(x, y) {
    this.x = x
    this.y = y
    this.baseX = this.x
    this.baseY = this.y
    this.density = Math.random() * 30 + 1
    this.size = 3
  }
  update() {
    let distanceX = mouse.x - this.x
    let distanceY = mouse.y - this.y
    let distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)
    let forceDX = distanceX / distance
    let forceDY = distanceY / distance
    let maxDistance = mouse.radius
    let force = (maxDistance - distance) / maxDistance
    let directionX = forceDX * force * this.density
    let directionY = forceDY * force * this.density
    if (distance < mouse.radius) {
      this.x -= directionX
      this.y -= directionY
    } else {
      if (this.x !== this.baseX) {
        let distanceX = this.x - this.baseX
        this.x -= distanceX / 5
      }
      if (this.y !== this.baseY) {
        let distanceY = this.y - this.baseY
        this.y -= distanceY / 5
      }
    }
  }
  draw() {
    ctx.beginPath()
    // ctx.fillStyle = "white";
    ctx.fillStyle =
      mappedImage[Math.floor(this.baseY)][Math.floor(this.baseX)][1]
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.closePath()
    ctx.fill()
  }
}

canvas.addEventListener("mouseleave", function () {
  mouse.x = undefined
  mouse.y = undefined
})

canvas.addEventListener("mousemove", function (e) {
  let bounds = canvas.getBoundingClientRect()
  mouse.x = e.clientX - bounds.left
  mouse.y = e.clientY - bounds.top
  // console.log(mouse.x, mouse.y);
})

image1.addEventListener("load", function () {
  ctx.drawImage(image1, 0, 0, canvas.width, canvas.height)
  const scannedImage = ctx.getImageData(0, 0, canvas.width, canvas.height)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  // const scannedData = scannedImage.data;
  // for (let i = 0; i < scannedData.length; i += 4) {
  //   const total = scannedData[i] + scannedData[i + 1] + scannedData[i + 2];
  //   const averageColorValue = total / 3;
  //   scannedData[i] = 0;
  // }
  // scannedImage.data = scannedData;
  // ctx.putImageData(scannedImage, 0, 0);
  // ctx.drawImage(image1, 0, 0, canvas.width, canvas.height);
  mapImage(scannedImage)
  console.log(mappedImage)

  function init() {
    for (let i = 0; i < numberOfParticles; i++) {
      let x = Math.random() * canvas.width
      let y = Math.random() * canvas.height
      particlesArray.push(new Particle(x, y))
    }
    console.log(particlesArray)
  }
  init()

  function animate() {
    // ctx.globalAlpha = 0.05;
    ctx.fillStyle = "rgb(0, 0, 0)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    // ctx.globalAlpha = 0.02;
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].draw()
      // ctx.globalAlpha = 0.15;
      particlesArray[i].update()
    }
    // connect();
    requestAnimationFrame(animate)
  }
  animate()
})
