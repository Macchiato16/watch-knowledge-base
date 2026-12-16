import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { createWatchTeachingModel, type CrownAction, type PhysicalPartId } from './watchModel'
import type { PartId } from './partsData'

export type Mode = 'assembled' | 'exploded' | 'movement' | 'section' | 'macro'
export type Angle = 'default' | 'front' | 'back' | 'left' | 'right' | 'top'
export type Pin = { id: PhysicalPartId; x: number; y: number; left: number; top: number }
export type View = {
  running: boolean
  demo: CrownAction | null
  mode: Mode
  angle: Angle
  part: PartId | null
  spread: number
  solo: boolean
  labels: boolean
  hd: boolean
  rate: number
}
type Point = [number, number, number]
const angles: Record<Angle, Point> = {
  default: [0.26, 1, 0.49],
  front: [0, 1, 0.003],
  back: [0, -1, 0.003],
  left: [-1, 0.08, 0],
  right: [1, 0.08, 0],
  top: [0, 0.08, -1]
}
const sizes: Record<PartId, number> = {
  'case-overall': 2.44,
  'mid-case': 1.98,
  lugs: 2.46,
  bezel: 1.79,
  'spring-bar': 1.05,
  'case-back': 1.84,
  crystal: 1.56,
  dial: 1.37,
  hands: 1.32,
  crown: 0.74,
  strap: 4.45,
  clasp: 1.03,
  movement: 1.53,
  rotor: 1.36,
  'balance-wheel': 0.52,
  hairspring: 0.33
}
export function createStage(
  host: HTMLElement,
  initial: View,
  pick: (id: PartId) => void,
  setPins: (pins: Pin[]) => void,
  onPhase: (label: string) => void,
  lost: () => void
) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.89
  renderer.localClippingEnabled = true
  const canvas = renderer.domElement
  canvas.setAttribute('aria-label', '腕表模型，可拖动旋转、缩放或点选部件')
  host.replaceChildren(canvas)
  const scene = new T.Scene()
  const studio = new RoomEnvironment()
  const pmrem = new T.PMREMGenerator(renderer)
  const env = pmrem.fromScene(studio, 0.04)
  studio.dispose()
  pmrem.dispose()
  scene.environment = env.texture
  scene.environmentIntensity = 0.85
  const key = new T.DirectionalLight(0xffedd4, 1.9)
  key.position.set(3, 6, 2)
  const rim = new T.DirectionalLight(0xa0ceff, 1.2)
  rim.position.set(-4, -4, -3)
  const model = createWatchTeachingModel(T)
  scene.add(key, rim, new T.AmbientLight(0xffffff, 0.36), model.root)
  const camera = new T.PerspectiveCamera(32, 1, 0.14, 85)
  const orbit = new OrbitControls(camera, canvas)
  orbit.enablePan = false
  orbit.minDistance = 0.44
  orbit.maxDistance = 48
  orbit.enableDamping = true
  orbit.dampingFactor = 0.15
  const goal = new T.Vector3(),
    direction = new T.Vector3(),
    offset = new T.Vector3()
  let view = initial,
    spread = view.spread,
    dirty = true,
    tween = true,
    visible = true
  let width = 1,
    height = 1,
    frame = 0,
    then = performance.now()
  const hidden = (o: T.Object3D) => {
    for (let node: T.Object3D | null = o; node; node = node.parent) if (!node.visible) return true
    return false
  }
  const refresh = () => {
    model.setState({
      explode: spread,
      shellGhost: +(view.mode === 'movement' || view.mode === 'macro'),
      selectedPart: view.demo ? null : view.part
    })
    model.root.updateMatrixWorld(true)
    dirty = true
  }
  function aim() {
    const { mode, angle, part } = view
    const half = Math.tan((camera.fov * Math.PI) / 360)
    goal.set(0, 0, 0)
    const rear = part === 'case-back' || part === 'rotor' || part === 'hairspring'
    let dir: Point = angles.default
    if (mode === 'exploded' || view.spread > 0) dir = [0.67, 0.19, 1]
    if (mode === 'movement') dir = [0.07, 1, 0.22]
    if (mode === 'section') dir = [0.23, 0.31, 1]
    if (mode === 'macro') dir = [0, -1, 0.17]
    let r = 0
    if (part) {
      const node = model.anchors[part === 'case-overall' ? 'mid-case' : part]
      node.getWorldPosition(goal)
      if (part === 'spring-bar') goal.x = 0
      else if (part === 'clasp') goal.z += 0.25
      else if (part === 'strap') {
        goal.z = -0.26
        r = 4.3 + view.spread * 1.25
      } else if (part === 'crown') goal.x -= 0.15
      else if (part === 'balance-wheel' || part === 'hairspring') goal.set(-0.38, goal.y, 0.52)
      else goal.set(0, goal.y, 0)
      dir = rear ? [0.12, -1, 0.25] : part === 'crown' ? [1, 0.62, 0.84] : [0.11, 1, 0.35]
      if (part === 'dial' || part === 'hands') {
        goal.set(0, goal.y, 0)
        dir = [0, 1, 0.11]
      }
      r = r || sizes[part]
    } else if (mode === 'macro') {
      goal.set(-0.38, -0.02, 0.52)
      r = 0.54
    } else if (mode === 'movement') r = 1.46
    else if (mode === 'section') r = 1.98
    if (view.spread > 0.1 && view.spread <= 0.28 && !part) dir = [0.08, 1, 0.25]
    if (view.demo === 'time' && !view.solo) {
      goal.set(0.24, 0, 0)
      dir = [0.025, 1, 0.23]
      r = 1.87
    } else if (view.demo === 'wind') {
      goal.set(1.72, 0.01, 0)
      dir = [1, 0.58, 0.55]
      r = 0.51
    }
    if (angle !== 'default') dir = angles[angle]
    direction.set(...dir).normalize()
    let distance = r / (half * Math.min(camera.aspect, 1))
    if (!r) {
      // Fit extremities in camera space including near-side perspective, even on portrait phones.
      const right = new T.Vector3().crossVectors(camera.up, direction).normalize()
      const up = new T.Vector3().crossVectors(direction, right)
      const points: T.Vector3[] = []
      const end = view.spread > 0
      for (const z of [-3.99 - (end ? 1.6 : 0), 3.42 + (end ? 1.15 : 0)])
        for (const x of [-0.78, 0.78])
          points.push(new T.Vector3(x, (end ? 0.94 : 0) - (z < 0 ? 0.71 : 0.43), z))
      for (const y of end ? [-1.98, 2.32] : [-0.4, 0.42])
        for (let i = 0; i < 12; i++)
          points.push(
            new T.Vector3(1.64 * Math.cos((i * Math.PI) / 6), y, 1.64 * Math.sin((i * Math.PI) / 6))
          )
      points.push(new T.Vector3(end ? 3 : 1.9, 0, 0))
      const bounds = new T.Box3().setFromPoints(points)
      bounds.getCenter(goal)
      goal.x = 0
      for (const v of points) {
        v.sub(goal)
        distance = Math.max(
          distance,
          v.dot(direction) +
            Math.max(Math.abs(v.dot(right)) / camera.aspect, Math.abs(v.dot(up))) / (half * 0.88)
        )
      }
    }
    offset.copy(direction).multiplyScalar(distance)
    tween = true
    dirty = true
  }
  const snap = () => {
    orbit.target.copy(goal)
    camera.position.copy(goal).add(offset)
    orbit.update()
    tween = false
  }
  function resize() {
    width = Math.max(1, host.clientWidth)
    height = Math.max(1, host.clientHeight)
    renderer.setPixelRatio(Math.min(devicePixelRatio, view.hd ? 2 : 1.15))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    aim()
    snap()
  }
  let elapsed = 0
  let previousTurn = 0
  let phase = ''
  function update(next: View, instant = false) {
    const prev = view
    view = next
    if (prev.demo !== view.demo) {
      if (prev.demo) model.moveCrown(prev.demo, 0, 0)
      elapsed = previousTurn = 0
      phase = ''
    }
    if (prev.mode !== view.mode) model.section(view.mode === 'section')
    model.isolate(
      view.solo ? view.part : null,
      view.mode === 'macro' || view.part === 'hairspring' || view.part === 'balance-wheel'
    )
    const old = spread
    spread = view.spread
    refresh()
    if (prev.hd !== view.hd) resize()
    else if (
      instant ||
      (view.running && !prev.running) ||
      prev.demo !== view.demo ||
      prev.mode !== view.mode ||
      prev.angle !== view.angle ||
      prev.part !== view.part ||
      prev.spread !== view.spread ||
      prev.solo !== view.solo
    )
      aim()
    if (!instant) {
      spread = old
      refresh()
    } else snap()
  }
  model.section(view.mode === 'section')
  update(view, true)
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(host)
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting
    dirty = true
  })
  io.observe(host)
  const ray = new T.Raycaster()
  const project = new T.Vector3()
  let pinsVisible = false
  function pins() {
    const pins: Pin[] = []
    const rear = camera.position.y < orbit.target.y
    const ids: PhysicalPartId[] = view.part
      ? [view.part === 'case-overall' ? 'mid-case' : view.part]
      : view.mode === 'macro'
        ? ['hairspring', 'balance-wheel']
        : view.mode === 'movement'
          ? ['balance-wheel', 'movement', 'crown']
          : view.mode === 'section'
            ? ['crystal', 'crown', 'case-back']
            : spread > 0.1 && spread <= 0.28
              ? ['lugs', 'spring-bar', 'strap', 'clasp']
              : spread > 0.28 && spread <= 0.45
                ? ['crystal', 'bezel', 'mid-case', 'crown']
                : spread > 0.45
                  ? ['crystal', 'hands', 'dial', 'movement', 'rotor', 'case-back']
                  : rear
                    ? ['case-back', 'rotor', 'strap', 'clasp']
                    : ['crystal', 'bezel', 'dial', 'crown', 'lugs']
    if (view.labels && !view.running)
      for (const id of ids) {
        model.anchors[id].getWorldPosition(project).project(camera)
        const x = (width * (1 + project.x)) / 2,
          y = (height * (1 - project.y)) / 2
        if (x < 2 || x > width - 2 || y < 2 || y > height - 2 || Math.abs(project.z) > 1) continue
        const left = x < width / 2 ? 10 : width - 74
        const rise = view.part === 'spring-bar' || view.part === 'hands' ? 96 : 30
        let top = view.part === 'dial' ? height - 68 : Math.max(12, Math.min(height - 46, y - rise))
        while (pins.some((p) => p.left === left && Math.abs(p.top - top) < 37)) top += 38
        if (top < height - 37) pins.push({ id, x, y, left, top })
      }
    pinsVisible = pins.length > 0
    setPins(pins)
  }
  const start = () => {
    tween = false
  }
  const changed = () => {
    dirty = true
  }
  orbit.addEventListener('start', start)
  orbit.addEventListener('change', changed)
  let downX = 0,
    downY = 0,
    downAt = 0
  const touches = new Set<number>()
  function down(e: PointerEvent) {
    touches.add(e.pointerId)
    downX = e.clientX
    downY = e.clientY
    downAt = touches.size === 1 ? performance.now() : -Infinity
  }
  function up(e: PointerEvent) {
    touches.delete(e.pointerId)
    if (
      e.type === 'pointercancel' ||
      Math.hypot(e.clientX - downX, e.clientY - downY) > 6 ||
      performance.now() - downAt > 450
    )
      return
    const box = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(((e.clientX - box.left) * 2) / width - 1, 1 - ((e.clientY - box.top) * 2) / height),
      camera
    )
    const hits = ray
      .intersectObjects(model.getRaycastTargets(), false)
      .filter((hit) => !hidden(hit.object) && (view.mode !== 'section' || hit.point.z <= 0))
    // The transparent crystal normally takes every tap. Leave its rim
    // selectable while letting the dial and hands beneath receive centre taps.
    const front = hits[0]
    const display = hits.find((h) => ['dial', 'hands'].includes(h.object.userData.partId))
    const throughGlass =
      front?.object.userData.partId === 'crystal' &&
      Math.hypot(front.point.x, front.point.z) < 0.94 &&
      spread < 0.1
    const hit =
      hits.find((h) => h.object.userData.partId === view.part) ??
      (throughGlass ? display : undefined) ??
      front
    if (hit) pick(hit.object.userData.partId)
  }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('webglcontextlost', lost)
  // Run the demonstration on the scene clock so pause, slow motion and
  // offscreen suspension apply equally to the crown and the movement.
  function announce(next: string) {
    if (next === phase) return
    phase = next
    onPhase(next)
  }
  function animateCrown(dt: number) {
    if (!view.running || !view.demo || !view.rate) return
    if (elapsed === 0 && tween && camera.position.distanceToSquared(goal.clone().add(offset)) > 0.045) {
      announce('镜头就位中')
      return
    }
    const time = view.demo === 'time'
    const duration = time ? 2.45 : 1.65
    elapsed = Math.min(duration, elapsed + dt * view.rate)
    const ease = (start: number, end: number) => T.MathUtils.smoothstep(elapsed, start, end)
    const lift = time ? ease(0, 0.44) - ease(2, 2.45) : 0
    const turn = time ? ease(0.52, 1.92) : ease(0, 0.75) * 0.5 + ease(0.9, 1.65) * 0.5
    model.moveCrown(view.demo, turn - previousTurn, lift)
    previousTurn = turn
    dirty = true
    announce(
      !time
        ? '转动表冠 · 上链'
        : elapsed < 0.52
          ? '拉出表冠'
          : elapsed < 2
            ? '调时 · 前进 10 分钟'
            : '推回表冠'
    )
    if (elapsed === duration) {
      elapsed = previousTurn = 0
      announce('')
    }
  }
  let last = 0
  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    if (!visible || document.hidden || now - then < (view.hd || view.running ? 14 : 30)) return
    const dt = Math.min(0.055, (now - then) / 1000)
    then = now
    if (spread !== view.spread) {
      spread = T.MathUtils.damp(spread, view.spread, 9, dt)
      if (Math.abs(spread - view.spread) < 0.001) spread = view.spread
      refresh()
    }
    if (tween) {
      const blend = 1 - Math.exp(-8 * dt)
      const current = camera.position.clone().sub(orbit.target)
      const length = T.MathUtils.lerp(current.length(), offset.length(), blend)
      const rot = new T.Quaternion().setFromUnitVectors(current.normalize(), offset.clone().normalize())
      current.applyQuaternion(new T.Quaternion().slerp(rot, blend))
      orbit.target.lerp(goal, blend)
      camera.position.copy(orbit.target).addScaledVector(current, length)
      if (camera.position.distanceTo(goal.clone().add(offset)) < 0.005) snap()
      dirty = true
    }
    orbit.update()
    animateCrown(dt)
    if (model.stepAnimation(dt * view.rate, view.rate > 0) || dirty) {
      renderer.render(scene, camera)
      if ((!view.running || pinsVisible) && (dirty || (view.labels && now - last > 150))) {
        pins()
        last = now
      }
      dirty = false
    }
  }
  frame = requestAnimationFrame(tick)
  return {
    update,
    spinRotor(amount: number) {
      model.spinRotor(amount)
      dirty = true
    },
    reset() {
      model.resetAnimationPose()
      dirty = true
    },
    dispose() {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      orbit.dispose()
      model.dispose()
      env.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }
}
