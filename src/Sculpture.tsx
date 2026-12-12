import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Move } from 'lucide-react'

const { cos, sin, PI } = Math
const figures = ['Trefoil', 'Cinquefoil', 'Lissajous']
type Point = [number, number, number]

function curve(t: number, figure: number): Point {
  if (figure === 2) return [2.6 * sin(t), 1.7 * sin(2 * t), 1.2 * cos(t)]
  const n = figure === 0 ? 2 : 4
  return [sin(t) + 2 * sin(n * t), cos(t) - 2 * cos(n * t), -sin((n + 1) * t)]
}

function unit(x: number, y: number, z: number): Point {
  const length = Math.hypot(x, y, z)
  return [x / length, y / length, z / length]
}

// Sweep a circular cross section along the curve in a plane normal to its tangent.
function mesh(figure: number) {
  const rings = [220, 330, 160][figure]
  const radius = [0.77, 0.43, 0.85][figure]
  return Array.from({ length: rings }, (_, i) => {
    const t = 2 * PI * i / rings
    const [x, y, z] = curve(t, figure)
    const [a, b, c] = curve(t + 0.0001, figure)
    const [dx, dy, dz] = unit(a - x, b - y, c - z)
    const [u, v] = unit(-dy, dx, 0)
    return Array.from({ length: 48 }, (_, j): Point => {
      const angle = 2 * PI * j / 48
      const r = radius * cos(angle)
      const s = radius * sin(angle)
      return [x + u * r - dz * v * s, y + v * r + dz * u * s, z + (dx * v - dy * u) * s]
    })
  })
}

function render(canvas: HTMLCanvasElement, model: Point[][], pitch: number, yaw: number) {
  const ctx = canvas.getContext('2d')!
  const ratio = Math.min(3, Math.max(2, window.devicePixelRatio))
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  canvas.width = width * ratio
  canvas.height = height * ratio
  ctx.scale(ratio, ratio)
  const roll = -0.36
  const projected = model.map(ring => ring.map(([x,y,z]): Point => {
    const horizontal = x * cos(yaw) + z * sin(yaw)
    const depth = z * cos(yaw) - x * sin(yaw)
    const vertical = y * cos(pitch) - depth * sin(pitch)
    return [horizontal * cos(roll) - vertical * sin(roll),
      horizontal * sin(roll) + vertical * cos(roll), y * sin(pitch) + depth * cos(pitch)]
  }))
  const points = projected.flat()
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const w = Math.max(...xs) - left
  const h = Math.max(...ys) - top
  const scale = Math.min((width - 6) / w, (height - 6) / h)
  ctx.translate((width - scale * w) / 2 - left * scale, (height - scale * h) / 2 - top * scale)
  ctx.scale(scale, scale)
  const faces = []
  for (const [i, ring] of projected.entries()) {
    const next = projected[(i + 1) % projected.length]
    for (const [j, a] of ring.entries()) {
      const k = (j + 1) % ring.length
      const b = next[j], c = next[k], d = ring[k]
      if ((b[0]-a[0]) * (d[1]-a[1]) > (b[1]-a[1]) * (d[0]-a[0])) continue
      faces.push({ corners: [a,b,c,d], depth: a[2]+b[2]+c[2]+d[2] })
    }
  }
  ctx.fillStyle = '#f9f9f6'
  ctx.strokeStyle = '#203fff'
  ctx.lineWidth = Math.min(1.45, width / 330) / scale
  ctx.lineJoin = 'round'
  for (const { corners } of faces.sort((a,b) => a.depth - b.depth)) {
    ctx.beginPath()
    for (const [x,y] of corners) ctx.lineTo(x,y)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
}

export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [figure, setFigure] = useState(0)
  useEffect(() => {
    const canvas = ref.current!
    const model = mesh(figure)
    let pitch = 0.44
    let yaw = -0.32
    let frame = 0
    function draw() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => render(canvas, model, pitch, yaw))
    }
    function move(event: PointerEvent) {
      if (!canvas.hasPointerCapture(event.pointerId)) return
      yaw += event.movementX / 110
      pitch -= event.movementY / 110
      draw()
    }
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    canvas.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', move)
    }
  }, [figure])
  return (
    <figure>
      <div className="stage">
        <canvas ref={ref} aria-label={figures[figure] + ' wireframe sculpture'} onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)} />
      </div>
      <figcaption>
        <span aria-live="polite">Fig. 0{figure + 1} — {figures[figure]}</span>
        <span className="drag"><Move size={14}/> Drag to rotate</span>
        <button aria-label="Previous figure" onClick={() => setFigure((figure + 2) % 3)}><ArrowLeft size={16}/></button>
        <button aria-label="Next figure" onClick={() => setFigure((figure + 1) % 3)}><ArrowRight size={16}/></button>
      </figcaption>
    </figure>
  )
}
