import { TubeGeometry, Curve, Vector3, Matrix4, Mesh, OrthographicCamera } from 'three'

// All four knots share the same tessellation so corresponding rings can be interpolated.
const tau = 2 * Math.PI,
  slices = 240,
  sides = 64,
  V = Vector3
const { sin, cos, exp, max, min, sqrt } = Math
class Strand extends Curve {
  constructor(form) {
    super()
    this.form = form
    this.arcLengthDivisions = 600
  }
  getPoint(t, v = new V()) {
    const u = t * tau
    switch (this.form) {
      case 0:
        return v.set(sin(u) + 2 * sin(2 * u), cos(u) - 2 * cos(2 * u), -1.13 * sin(3 * u))
      case 1:
        return v.set(2.45 * cos(u), 2.45 * sin(u), 1.25 * sin(4 * u))
      case 2:
        return v.set(2.9 * cos(u), 1.65 * sin(2 * u), 1.3 * sin(u))
      default: {
        const r = 2.08 + 0.9 * cos(5 * u)
        return v.set(r * cos(u), r * sin(u), 0.6 * sin(5 * u))
      }
    }
  }
}

function model(form) {
  const path = new Strand(form),
    radius = [0.82, 0.65, 0.84, 0.57][form]
  const geo = new TubeGeometry(path, slices, radius, sides, true)
  const { position, normal } = geo.attributes
  // Approximate diffuse occlusion by integrating a sparse set of spheres along the strand.
  const bones = Array.from({ length: 60 }, (_, i) => path.getPointAt(i / 60))
  const ao = new Float32Array(position.count)
  let p = new V(),
    n = new V(),
    delta = new V()
  for (let j = 0; j < position.count; j++) {
    p.fromBufferAttribute(position, j)
    n.fromBufferAttribute(normal, j)
    let blocked = 0
    for (const bone of bones) {
      delta.subVectors(bone, p)
      const d = delta.lengthSq()
      blocked += max(0, delta.dot(n) + radius * 0.35) / (d * d + 0.01)
    }
    ao[j] = 0.1 + 0.9 * exp(-0.53 * blocked * radius * radius)
  }
  return { geo, ao }
}

// Studio environment in view space. Large overhead strip, side flags and two narrow bounce lights.
function enamel(x, y, z, ao, tint) {
  const lobe = (x0, y0, z0, k) => exp(k * min(0, x * x0 + y * y0 + z * z0 - 1))
  const strip = (a, b, w, h) => exp(-(a * a * w + b * b * h))
  const top = lobe(-0.35, 0.74, 0.574, 6),
    face = lobe(0.48, 0.22, 0.85, 4)
  const bounce = lobe(0.63, -0.67, 0.39, 9),
    rim = (1 - z) ** 3
  const u = x + 0.26 * y,
    v = y - 0.26 * x
  const gloss =
    strip(u + 0.21, v - 0.64, 5, 175) * 0.67 +
    strip(u + 0.38, v - 0.545, 8, 600) * 0.18 +
    strip(u - 0.78, v - 0.025, 320, 6) * 0.56 +
    strip(u + 0.916, v + 0.14, 1080, 3) * 0.65 +
    strip(u - 0.04, v + 0.88, 6, 560) * 0.39 +
    lobe(-0.42, 0.5, 0.757, 42) * 0.36
  const lit = 0.38 + 0.46 * y + 0.3 * z + 0.3 * top + 0.12 * face + 0.31 * bounce + 0.24 * rim
  const shine = (gloss * 208 + rim * 93 + top * 36 + 8 * face) * ao
  const k = min(1.1, max(0.015, lit)) * ao
  const blue = 255 * min(1, k * 1.4)
  const red = 10 * k + 5 * ao
  return [
    min(255, shine + red + (blue - red) * tint),
    min(255, shine * 1.1 + 20 * k + 34 * k * k + 17 * bounce * ao + 17 * tint * k),
    min(255, shine + blue * (1 - tint) + 13 * k * tint),
  ]
}

// Depth test and Gouraud shading into a single reusable RGBA buffer. Back faces are culled.
function triangle(a, b, c, xy, rgb, depth, pixels, w) {
  const x = xy[a],
    y = xy[a + 1],
    dx = xy[b] - x,
    dy = xy[b + 1] - y,
    ex = xy[c] - x,
    ey = xy[c + 1] - y
  const det = dx * ey - ex * dy
  if (det >= -0.00001) return
  const x0 = max(0, Math.ceil(x + min(0, dx, ex))),
    x1 = min(w - 1, Math.floor(x + max(0, dx, ex)))
  const y0 = max(0, Math.ceil(y + min(0, dy, ey))),
    y1 = min(w - 1, Math.floor(y + max(0, dy, ey)))
  const us = ey / det,
    vs = -dy / det
  for (let j = y0; j <= y1; j++) {
    let u = (x0 - x) * us - ((j - y) * ex) / det,
      v = (x0 - x) * vs + ((j - y) * dx) / det
    for (let i = x0, k = j * w + i; i <= x1; i++, k++, u += us, v += vs) {
      const l = 1 - u - v
      if (l < -0.0001 || u < -0.0001 || v < -0.0001) continue
      const z = l * xy[a + 2] + u * xy[b + 2] + v * xy[c + 2]
      if (z >= depth[k]) continue
      depth[k] = z
      const d = k * 4
      pixels[d] = l * rgb[a] + u * rgb[b] + v * rgb[c]
      pixels[d + 1] = l * rgb[a + 1] + u * rgb[b + 1] + v * rgb[c + 1]
      pixels[d + 2] = l * rgb[a + 2] + u * rgb[b + 2] + v * rgb[c + 2]
      pixels[d + 3] = 255
    }
  }
}
export function studio(canvas) {
  const camera = new OrthographicCamera(-4, 4, 4, -4, 0.01, 50)
  camera.position.z = 10
  camera.updateMatrixWorld()
  const ctx = canvas.getContext('2d'),
    forms = [model(0)]
  const mesh = new Mesh(forms[0].geo)
  const count = mesh.geometry.attributes.position.count,
    idx = mesh.geometry.index.array
  const rgb = new Float32Array(count * 3),
    xy = new Float32Array(count * 3),
    mvp = new Matrix4()
  const p = new V(),
    n = new V(),
    q = new V()
  let image, depth
  function draw({ ax, ay, az, from, to, mix, tint }) {
    const w = canvas.width
    if (image?.width !== w) {
      image = ctx.createImageData(w, w)
      depth = new Float32Array(w * w)
    } else image.data.fill(0)
    depth.fill(2)
    const A = (forms[from] ??= model(from)),
      B = (forms[to] ??= model(to))
    const a = A.geo.attributes,
      b = B.geo.attributes
    mesh.rotation.set(ax, ay, az, 'YXZ')
    mesh.updateMatrixWorld()
    mvp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld)
    let left = 1,
      right = -1,
      top = 1,
      bottom = -1
    for (let i = 0, j = 0; i < count; i++, j += 3) {
      p.fromBufferAttribute(a.position, i)
      n.fromBufferAttribute(a.normal, i)
      if (mix) {
        p.lerp(q.fromBufferAttribute(b.position, i), mix)
        n.lerp(q.fromBufferAttribute(b.normal, i), mix).normalize()
      }
      p.applyMatrix4(mvp)
      n.applyQuaternion(mesh.quaternion)
      xy[j] = p.x
      xy[j + 1] = -p.y
      xy[j + 2] = p.z
      left = min(left, p.x)
      right = max(right, p.x)
      top = min(top, -p.y)
      bottom = max(bottom, -p.y)
      if (n.z > -0.12) {
        const [r, g, blue] = enamel(n.x, n.y, max(0, n.z), A.ao[i] * (1 - mix) + B.ao[i] * mix, tint)
        rgb[j] = r
        rgb[j + 1] = g
        rgb[j + 2] = blue
      }
    }
    const scale = (w * 0.965) / max(1.48, right - left, bottom - top)
    for (let i = 0; i < xy.length; i += 3) {
      xy[i] = (xy[i] - (left + right) / 2) * scale + w / 2
      xy[i + 1] = (xy[i + 1] - (top + bottom) / 2) * scale + w / 2
    }
    for (let i = 0; i < idx.length; i += 3)
      triangle(idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3, xy, rgb, depth, image.data, w)
    ctx.putImageData(image, 0, 0)
  }
  return {
    draw,
    dispose() {
      forms.forEach((f) => f.geo.dispose())
      mesh.material.dispose()
    },
  }
}
