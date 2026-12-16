import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { Material } from './data'

// Both halves use the same camera, geometry, studio and exposure.
export function caseScene(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  const canvas = renderer.domElement
  host.replaceChildren(canvas)
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
  const studio = new RoomEnvironment()
  const generator = new T.PMREMGenerator(renderer)
  const env = generator.fromScene(studio, 0.035)
  generator.dispose()
  studio.dispose()
  const scene = new T.Scene()
  scene.environment = env.texture
  const key = new T.DirectionalLight()
  key.position.set(3, 5, 1)
  const edge = new T.DirectionalLight(0xd4eaff, 0.85)
  edge.position.set(-4, 1, -4)
  scene.add(key, edge)
  const camera = new T.PerspectiveCamera(34, 1, 0.1, 60)
  const orbit = new OrbitControls(camera, canvas)
  orbit.enablePan = false
  orbit.enableZoom = false
  orbit.minPolarAngle = 0.04
  orbit.maxPolarAngle = Math.PI - 0.04
  const scratch = document.createElement('canvas')
  scratch.width = scratch.height = 512
  const ctx = scratch.getContext('2d')!
  for (let i = 0; i < 512; i++) {
    const c = 130 + Math.round(74 * Math.sin(i * 125.52) * Math.cos(i * 6.67))
    ctx.fillStyle = 'rgb(' + c + ',' + c + ',' + c + ')'
    ctx.fillRect(0, i, 512, 1)
  }
  const grain = new T.CanvasTexture(scratch)
  grain.wrapT = T.RepeatWrapping
  grain.repeat.y = 2
  const body = [new T.MeshStandardMaterial(), new T.MeshStandardMaterial()]
  const dial = new T.MeshStandardMaterial({ color: 0x172738, roughness: 0.44, metalness: 0.26 })
  const silver = new T.MeshStandardMaterial({ color: 0xfdf2d6, roughness: 0.26, metalness: 0.66 })
  const accent = new T.MeshStandardMaterial({ color: 0xc18446 })
  const geometries = new Set<T.BufferGeometry>()
  const shell: T.Mesh[] = []
  function mesh(shape: T.BufferGeometry, material = body[0], x = 0, y = 0, z = 0) {
    geometries.add(shape)
    const piece = new T.Mesh(shape, material)
    if (material === body[0]) shell.push(piece)
    piece.position.set(x, y, z)
    scene.add(piece)
    return piece
  }
  function lathe(profile: number[][]) {
    mesh(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        96
      )
    )
  }
  lathe([
    [0, -0.29],
    [1.17, -0.29],
    [1.32, -0.25],
    [1.41, -0.15],
    [1.41, 0.09],
    [1.37, 0.14],
    [1.18, 0.14],
    [1.18, -0.2],
    [0, -0.2]
  ])
  lathe([
    [1.18, 0.13],
    [1.39, 0.13],
    [1.4, 0.17],
    [1.32, 0.27],
    [1.29, 0.29],
    [1.184, 0.29],
    [1.16, 0.26],
    [1.16, 0.13],
    [1.18, 0.13]
  ])
  for (const [r, y] of [
    [1.391, 0.189],
    [1.19, 0.278],
    [1.35, -0.2]
  ]) {
    mesh(new T.TorusGeometry(r, 0.013, 8, 100), body[0], 0, y).rotation.x = Math.PI / 2
  }
  mesh(new T.CylinderGeometry(1.17, 1.17, 0.11, 96), dial, 0, 0.16)
  for (let i = 0; i < 60; i++) {
    const angle = (i * Math.PI) / 30
    const major = i % 5 === 0
    const r = major ? 1.014 : 1.087
    mesh(
      new T.BoxGeometry(major ? 0.055 : 0.015, 0.022, major ? 0.175 : 0.056),
      silver,
      Math.sin(angle) * r,
      0.23,
      -Math.cos(angle) * r
    ).rotation.y = -angle
  }
  for (const [length, rotation, y] of [
    [0.67, 1, 0.256],
    [0.94, -1.05, 0.28],
    [1.08, 3.66, 0.299]
  ]) {
    const geo = new T.BoxGeometry(length > 1 ? 0.015 : 0.054, 0.014, length)
    geo.translate(0, 0, -length * 0.42)
    mesh(geo, length > 1 ? accent : silver, 0, y).rotation.y = rotation
  }
  mesh(new T.CylinderGeometry(0.065, 0.065, 0.08, 32), silver, 0, 0.29)
  for (const side of [-1, 1])
    for (const end of [-1, 1]) {
      const lug = new T.Shape()
      lug.moveTo(-0.19, 0)
      lug.lineTo(0.19, 0)
      lug.lineTo(0.11, 0.78)
      lug.lineTo(-0.11, 0.78)
      lug.closePath()
      const geo = new T.ExtrudeGeometry(lug, {
        depth: 0.22,
        bevelSize: 0.033,
        bevelThickness: 0.036,
        bevelSegments: 3
      })
      geo.translate(0, 0, -0.11)
      mesh(geo, body[0], side * 0.79, -0.002, end * 1.02).rotation.x = end * (Math.PI / 2 + 0.19)
    }
  mesh(new T.CylinderGeometry(0.205, 0.205, 0.24, 44), body[0], 1.52).rotation.z = Math.PI / 2
  const ridge = new T.BoxGeometry(0.2, 0.02, 0.028)
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16
    mesh(ridge, body[0], 1.52, 0.206 * Math.cos(a), 0.206 * Math.sin(a)).rotation.x = a
  }
  let w = 0,
    h = 0,
    scheduled = 0
  function draw() {
    scheduled = 0
    renderer.setScissorTest(true)
    for (let i = 0; i < 2; i++) {
      for (const piece of shell) piece.material = body[i]
      renderer.setViewport(i * w, 0, w, h)
      renderer.setScissor(i * w, 0, w, h)
      renderer.render(scene, camera)
    }
  }
  function request() {
    if (!scheduled) scheduled = requestAnimationFrame(draw)
  }
  function reset() {
    camera.position
      .set(0.27, 1, 0.52)
      .normalize()
      .multiplyScalar(7.3 / Math.min(1, camera.aspect))
    orbit.update()
    request()
  }
  const observer = new ResizeObserver(() => {
    w = Math.max(1, host.clientWidth / 2)
    h = Math.max(1, host.clientHeight)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w * 2, h, false)
    camera.position.setLength(7.3 / Math.min(1, camera.aspect))
    request()
  })
  observer.observe(host)
  orbit.addEventListener('change', request)
  reset()
  return {
    reset,
    magnify(factor: number) {
      camera.zoom = factor
      camera.updateProjectionMatrix()
      request()
    },
    update(pair: Material[], finish: number, light: number) {
      key.color.setHex([0xfffcf6, 0xffbd78, 0xaad7ff][light])
      key.intensity = light === 0 ? 1.6 : 3.7
      scene.environmentIntensity = light === 0 ? 0.83 : 0.53
      pair.forEach((m, i) => {
        const ceramic = m.id === 'ceramic'
        const mat = body[i]
        mat.color.set(ceramic ? '#f2f1eb' : m.id === 'steel' ? '#99a4ae' : m.color)
        mat.metalness = ceramic ? 0.04 : 0.91
        mat.roughness = [0.12, 0.52, 0.72][finish]
        mat.roughnessMap = finish === 1 ? grain : null
        mat.bumpMap = finish === 1 ? grain : null
        mat.bumpScale = 0.0016
        mat.needsUpdate = true
      })
      request()
    },
    dispose() {
      observer.disconnect()
      cancelAnimationFrame(scheduled)
      orbit.dispose()
      for (const g of geometries) g.dispose()
      for (const m of [...body, silver, dial, accent]) m.dispose()
      grain.dispose()
      env.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }
}
