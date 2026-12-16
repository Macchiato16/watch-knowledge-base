import type * as THREEType from 'three'
import { CASE_OVERALL_SUBPARTS, type PartId } from './partsData'

export type CrownAction = 'wind' | 'time'
export type PhysicalPartId = Exclude<PartId, 'case-overall'>

const SHELL_PARTS: Set<PhysicalPartId> = new Set([
  'crystal',
  'mid-case',
  'lugs',
  'spring-bar',
  'bezel',
  'case-back',
  'strap',
  'clasp'
])

interface BaseMatState {
  colorHex: number
  opacity: number
  transparent: boolean
  depthWrite: boolean
  envMapIntensity: number
}

export interface WatchTeachingModel {
  root: THREEType.Group
  anchors: Record<PhysicalPartId, THREEType.Object3D>
  spinRotor: (amount: number) => void
  moveCrown: (action: CrownAction, turn: number, lift: number) => void
  isolate: (part: PartId | null, macro: boolean) => void
  section: (active: boolean) => void
  getRaycastTargets: () => THREEType.Object3D[]
  setState: (opts: { explode: number; shellGhost: number; selectedPart: PartId | null }) => void
  stepAnimation: (dt: number, advanceMechanism: boolean) => boolean
  resetAnimationPose: () => void
  dispose: () => void
}

export function createWatchTeachingModel(THREE: typeof THREEType): WatchTeachingModel {
  const root = new THREE.Group()

  const geometries: THREEType.BufferGeometry[] = []
  const materials: THREEType.Material[] = []
  const partGroups = new Map<PhysicalPartId, THREEType.Group>()
  const partMeshes = new Map<PhysicalPartId, THREEType.Mesh[]>()
  const allPickables: THREEType.Mesh[] = []

  const trackGeo = <T extends THREEType.BufferGeometry>(g: T): T => {
    geometries.push(g)
    return g
  }

  const createPartMat = (
    params: THREEType.MeshStandardMaterialParameters
  ): THREEType.MeshStandardMaterial => {
    const mat = new THREE.MeshStandardMaterial(params)
    materials.push(mat)
    return mat
  }

  // 共享高亮线材质，静止时不需要重绘
  const sharedEdgeMat = new THREE.LineBasicMaterial({
    color: 0xa5f3fc,
    transparent: true,
    opacity: 0.95,
    depthTest: true
  })
  materials.push(sharedEdgeMat)

  const registerMesh = (partId: PhysicalPartId, mesh: THREEType.Mesh, isHitProxy = false): THREEType.Mesh => {
    mesh.userData.partId = partId
    mesh.userData.isHitProxy = isHitProxy
    if (isHitProxy) materials.push(mesh.material as THREEType.Material)
    if (!isHitProxy) {
      const mat = mesh.material as THREEType.MeshStandardMaterial
      const baseState: BaseMatState = {
        colorHex: mat.color.getHex(),
        opacity: mat.opacity,
        transparent: mat.transparent,
        depthWrite: mat.depthWrite,
        envMapIntensity: mat.envMapIntensity ?? 1
      }
      mesh.userData.baseMat = baseState

      // 为每个可视网格附加高精度折角轮廓线，选中时点亮描边
      const edgeGeo = trackGeo(new THREE.EdgesGeometry(mesh.geometry, 26))
      const edgeLines = new THREE.LineSegments(edgeGeo, sharedEdgeMat)
      edgeLines.visible = false
      edgeLines.raycast = () => {}
      edgeLines.renderOrder = 4
      mesh.add(edgeLines)
      mesh.userData.edgeLines = edgeLines

      const list = partMeshes.get(partId) ?? []
      list.push(mesh)
      partMeshes.set(partId, list)
    }
    allPickables.push(mesh)
    return mesh
  }

  const initPartGroup = (partId: PhysicalPartId): THREEType.Group => {
    const g = new THREE.Group()
    g.name = `part-${partId}`
    partGroups.set(partId, g)
    root.add(g)
    return g
  }

  const steelBrushedMat = () =>
    createPartMat({
      color: 0x9eacbc,
      metalness: 0.82,
      roughness: 0.26
    })
  const steelPolishedMat = () =>
    createPartMat({
      color: 0xeaf0f6,
      metalness: 0.9,
      roughness: 0.14
    })

  // =========================================================================
  // 1. 中壳 (mid-case)：环形主体 + 斜面表圈口 + 把管护肩（不含表耳，与表耳独立区分）
  // =========================================================================
  const midCaseGroup = initPartGroup('mid-case')

  const caseProfile = [
    new THREE.Vector2(1.21, -0.27),
    new THREE.Vector2(1.45, -0.27),
    new THREE.Vector2(1.53, -0.18),
    new THREE.Vector2(1.55, 0.0),
    new THREE.Vector2(1.52, 0.17),
    new THREE.Vector2(1.46, 0.19),
    new THREE.Vector2(1.19, 0.2),
    new THREE.Vector2(1.23, 0.18),
    new THREE.Vector2(1.23, -0.2),
    new THREE.Vector2(1.21, -0.27)
  ]
  const midCaseBody = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(caseProfile, 64)), steelBrushedMat())
  registerMesh('mid-case', midCaseBody)
  midCaseGroup.add(midCaseBody)

  // Separate polished and satin bevels create distinct reflections around the case.
  for (const [r, y, radius] of [
    [1.51, 0.178, 0.015],
    [1.532, -0.156, 0.012]
  ]) {
    const bevel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(r, radius, 8, 96)), steelPolishedMat())
    bevel.rotation.x = Math.PI / 2
    bevel.position.y = y
    midCaseGroup.add(registerMesh('mid-case', bevel))
  }
  // A separate annular seat and polished bevel leave the crystal aperture open.
  const bezelGroup = initPartGroup('bezel')
  const bezelProfile = [
    [1.185, 0.194],
    [1.46, 0.194],
    [1.472, 0.216],
    [1.41, 0.283],
    [1.35, 0.315],
    [1.227, 0.315],
    [1.205, 0.286],
    [1.205, 0.246],
    [1.185, 0.246],
    [1.185, 0.194]
  ].map(([r, y]) => new THREE.Vector2(r, y))
  const ring = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(bezelProfile, 96)), steelPolishedMat())
  bezelGroup.add(registerMesh('bezel', ring))
  const satin = new THREE.Mesh(trackGeo(new THREE.RingGeometry(1.244, 1.338, 96)), steelBrushedMat())
  satin.rotation.x = -Math.PI / 2
  satin.position.y = 0.32
  bezelGroup.add(registerMesh('bezel', satin))

  const crownTube = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 24)),
    steelPolishedMat()
  )
  crownTube.rotation.z = Math.PI / 2
  crownTube.position.set(1.55, 0.01, 0)
  registerMesh('mid-case', crownTube)
  midCaseGroup.add(crownTube)

  // =========================================================================
  // 2. 表耳 (lugs)：12点与6点方向四只微弯倒角表耳 + 侧面生耳穿孔细节
  // =========================================================================
  const lugsGroup = initPartGroup('lugs')
  const lugsTopSub = new THREE.Group()
  const lugsBottomSub = new THREE.Group()
  lugsGroup.add(lugsTopSub, lugsBottomSub)

  const lugShape = new THREE.Shape()
  lugShape.moveTo(-0.155, 0)
  lugShape.lineTo(0.155, 0)
  lugShape.lineTo(0.105, 0.7)
  lugShape.quadraticCurveTo(0.075, 0.79, 0.0, 0.79)
  lugShape.quadraticCurveTo(-0.075, 0.79, -0.105, 0.7)
  lugShape.closePath()

  const lugGeo = trackGeo(
    new THREE.ExtrudeGeometry(lugShape, {
      depth: 0.27,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.024,
      bevelThickness: 0.024
    })
  )
  lugGeo.translate(0, 0, -0.135)

  const lugPinHoleGeo = trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.29, 14))
  lugPinHoleGeo.rotateZ(Math.PI / 2)

  const lugHitGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.38, 0.86))

  const buildLugPair = (holder: THREEType.Group, zDir: 1 | -1) => {
    const pairFrame = new THREE.Group()
    pairFrame.rotation.y = zDir === 1 ? 0 : Math.PI
    for (const x of [-0.86, 0.86]) {
      const lug = new THREE.Mesh(lugGeo, steelBrushedMat())
      lug.rotation.x = Math.PI / 2 + 0.12
      lug.position.set(x, 0.02, 1.31)
      registerMesh('lugs', lug)
      pairFrame.add(lug)

      // 表耳外侧生耳孔端头示意，增强辨识度
      const lugHolePin = new THREE.Mesh(
        lugPinHoleGeo,
        createPartMat({ color: 0x64748b, metalness: 0.85, roughness: 0.3 })
      )
      lugHolePin.position.set(x, -0.03, 1.72)
      registerMesh('lugs', lugHolePin)
      pairFrame.add(lugHolePin)

      // 手机端表耳独立点击热区
      const lugHit = new THREE.Mesh(lugHitGeo, new THREE.MeshBasicMaterial({ visible: false }))
      lugHit.position.set(x, -0.01, 1.68)
      registerMesh('lugs', lugHit, true)
      pairFrame.add(lugHit)
    }
    holder.add(pairFrame)
  }

  buildLugPair(lugsTopSub, -1)
  buildLugPair(lugsBottomSub, 1)

  // =========================================================================
  // 3. 表镜 (crystal)：微拱蓝宝石玻璃 + 边缘高光密封环
  // =========================================================================
  const crystalGroup = initPartGroup('crystal')
  const crystalProfile = [
    new THREE.Vector2(0, 0.065),
    new THREE.Vector2(0.75, 0.058),
    new THREE.Vector2(1.16, 0.035),
    new THREE.Vector2(1.2, 0.0),
    new THREE.Vector2(1.2, -0.03),
    new THREE.Vector2(0.8, -0.015),
    new THREE.Vector2(0, -0.01)
  ]
  const crystalGlass = new THREE.Mesh(
    trackGeo(new THREE.LatheGeometry(crystalProfile, 56)),
    createPartMat({
      color: 0xdbeafe,
      metalness: 0.08,
      roughness: 0.06,
      transparent: true,
      opacity: 0.095,
      depthWrite: false
    })
  )
  registerMesh('crystal', crystalGlass)
  crystalGroup.add(crystalGlass)

  const crystalRim = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.195, 0.024, 14, 64)),
    createPartMat({
      color: 0x93c5fd,
      metalness: 0.25,
      roughness: 0.18,
      transparent: true,
      opacity: 0.75
    })
  )
  crystalRim.rotation.x = Math.PI / 2
  registerMesh('crystal', crystalRim)
  crystalGroup.add(crystalRim)

  // =========================================================================
  // 4. 底盖 (case-back)：旋入式背透金属外圈（含开盖凹槽）+ 背透蓝宝石镜片
  // =========================================================================
  const caseBackGroup = initPartGroup('case-back')
  const backRingProfile = [
    new THREE.Vector2(1.02, 0.05),
    new THREE.Vector2(1.42, 0.05),
    new THREE.Vector2(1.44, -0.02),
    new THREE.Vector2(1.36, -0.075),
    new THREE.Vector2(1.02, -0.075),
    new THREE.Vector2(1.02, 0.05)
  ]
  const caseBackRing = new THREE.Mesh(
    trackGeo(new THREE.LatheGeometry(backRingProfile, 64)),
    steelBrushedMat()
  )
  registerMesh('case-back', caseBackRing)
  caseBackGroup.add(caseBackRing)

  const notchGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.05, 0.07))
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2
    const notch = new THREE.Mesh(notchGeo, createPartMat({ color: 0x64748b, metalness: 0.7, roughness: 0.4 }))
    notch.position.set(Math.cos(angle) * 1.32, -0.062, Math.sin(angle) * 1.32)
    notch.rotation.y = -angle
    registerMesh('case-back', notch)
    caseBackGroup.add(notch)
  }

  const backGlass = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.025, 1.025, 0.035, 48)),
    createPartMat({
      color: 0xe0f2fe,
      metalness: 0.06,
      roughness: 0.08,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    })
  )
  backGlass.position.y = -0.02
  registerMesh('case-back', backGlass)
  caseBackGroup.add(backGlass)

  // =========================================================================
  // 5. 表冠 (crown)：防滑坑纹旋钮 + 内部上链把芯（柄轴）
  // =========================================================================
  const crownGroup = initPartGroup('crown')
  const grip = new THREE.Group()
  crownGroup.add(grip)
  const crownHead = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 32)),
    steelPolishedMat()
  )
  crownHead.rotation.z = Math.PI / 2
  crownHead.position.x = 0.14
  registerMesh('crown', crownHead)
  grip.add(crownHead)

  const crownCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.19, 0.23, 0.045, 32)),
    steelBrushedMat()
  )
  crownCap.rotation.z = -Math.PI / 2
  crownCap.position.x = 0.265
  registerMesh('crown', crownCap)
  grip.add(crownCap)

  const ridgeGeo = trackGeo(new THREE.BoxGeometry(0.205, 0.024, 0.024))
  const ridgeMat = steelBrushedMat()
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2
    const ridge = new THREE.Mesh(ridgeGeo, ridgeMat)
    ridge.position.set(0.14, Math.cos(a) * 0.242, Math.sin(a) * 0.242)
    ridge.rotation.x = a
    registerMesh('crown', ridge)
    grip.add(ridge)
  }

  const witness = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.006, 0.025, 0.146)),
    createPartMat({ color: 0x103552, metalness: 0.4, roughness: 0.4 })
  )
  witness.position.set(0.29, 0, 0.08)
  grip.add(registerMesh('crown', witness))
  // A contrasting flute makes rotation legible from the dial side, too.
  const indexMark = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.21, 0.013, 0.035)),
    createPartMat({ color: 0x12324d, metalness: 0.24, roughness: 0.35 })
  )
  indexMark.position.set(0.14, 0.255, 0)
  grip.add(registerMesh('crown', indexMark))
  const windingStem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.62, 16)),
    createPartMat({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
  )
  windingStem.rotation.z = Math.PI / 2
  windingStem.position.x = -0.26
  registerMesh('crown', windingStem)
  crownGroup.add(windingStem)

  const crownHitProxy = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.35, 12, 12)),
    new THREE.MeshBasicMaterial({ visible: false })
  )
  crownHitProxy.position.x = 0.12
  registerMesh('crown', crownHitProxy, true)
  grip.add(crownHitProxy)

  // =========================================================================
  // 6. 表带 (strap)：上下两端弧形多节渐变表带 + 生耳栓 + 活动游环（表扣已独立拆分）
  // =========================================================================
  const strapGroup = initPartGroup('strap')
  const strapTopSub = new THREE.Group()
  const strapBottomSub = new THREE.Group()
  strapGroup.add(strapTopSub, strapBottomSub)

  const strapRubberMat = () =>
    createPartMat({
      color: 0x1e293b,
      metalness: 0.15,
      roughness: 0.58
    })
  const strapAccentMat = () =>
    createPartMat({
      color: 0x334155,
      metalness: 0.22,
      roughness: 0.45
    })

  // Keep the spring bars separate from the strap so the tips can retract
  // before the end links move away from the lug holes.
  const bars = initPartGroup('spring-bar')
  const tips: { tip: THREEType.Group; sign: number }[] = []
  function makeBar() {
    const bar = new THREE.Group()
    bars.add(bar)
    function shaft(parent: THREEType.Group, x: number, r: number, length: number, polished: boolean) {
      const mesh = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(r, r, length, 24)),
        polished ? steelPolishedMat() : steelBrushedMat()
      )
      mesh.rotation.z = Math.PI / 2
      mesh.position.x = x
      parent.add(registerMesh('spring-bar', mesh))
    }
    shaft(bar, 0, 0.055, 1.22, false)
    for (const sign of [-1, 1]) {
      const tip = new THREE.Group()
      bar.add(tip)
      tips.push({ tip, sign })
      shaft(tip, 0, 0.036, 0.21, true)
      shaft(tip, sign * 0.076, 0.056, 0.026, false)
      shaft(tip, sign * 0.032, 0.056, 0.022, true)
      shaft(tip, sign * 0.145, 0.022, 0.12, true)
    }
    const hit = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.115, 0.115, 1.64, 12)),
      new THREE.MeshBasicMaterial({ visible: false })
    )
    hit.rotation.z = Math.PI / 2
    bar.add(registerMesh('spring-bar', hit, true))
    return { bar, hit }
  }
  const upperBar = makeBar(),
    lowerBar = makeBar()

  const buildStrapHalf = (targetGroup: THREEType.Group, zDir: 1 | -1, isTopShortEnd: boolean) => {
    const segments = [
      { w: 1.48, len: 0.42, thick: 0.16, y: -0.03, zOff: 1.9, tilt: 0.08 },
      { w: 1.38, len: 0.46, thick: 0.145, y: -0.1, zOff: 2.33, tilt: 0.2 },
      { w: 1.28, len: 0.48, thick: 0.13, y: -0.23, zOff: 2.77, tilt: 0.32 },
      { w: 1.2, len: 0.44, thick: 0.115, y: -0.39, zOff: 3.18, tilt: 0.44 }
    ]

    segments.forEach((seg, idx) => {
      const block = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(seg.w, seg.thick, seg.len)),
        strapRubberMat()
      )
      block.position.set(0, seg.y, zDir * seg.zOff)
      block.rotation.x = zDir * seg.tilt
      registerMesh('strap', block)
      targetGroup.add(block)

      const groove = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(seg.w * 0.56, seg.thick + 0.014, seg.len * 0.82)),
        strapAccentMat()
      )
      groove.position.copy(block.position)
      groove.rotation.copy(block.rotation)
      registerMesh('strap', groove)
      targetGroup.add(groove)

      // 6点方向长带端扣眼孔细节
      if (!isTopShortEnd && idx >= 1) {
        const holeDot = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(0.048, 0.048, seg.thick + 0.024, 12)),
          createPartMat({ color: 0x0f172a, metalness: 0.1, roughness: 0.9 })
        )
        holeDot.position.copy(block.position)
        holeDot.rotation.copy(block.rotation)
        registerMesh('strap', holeDot)
        targetGroup.add(holeDot)
      }
    })

    // 12点方向表带游环（Keeper loop）
    if (isTopShortEnd) {
      const keeper = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.34, 0.22, 0.16)), strapAccentMat())
      keeper.position.set(0, -0.31, zDir * 2.98)
      keeper.rotation.x = zDir * 0.38
      registerMesh('strap', keeper)
      targetGroup.add(keeper)
    }
  }

  buildStrapHalf(strapTopSub, -1, true)
  buildStrapHalf(strapBottomSub, 1, false)

  // =========================================================================
  // 7. 表扣 (clasp)：12点方向表带末端独立金属表扣（铰链生耳轴 + 左右弧臂 + 前横梁 + 中央扣针）
  // =========================================================================
  const claspGroup = initPartGroup('clasp')
  const claspLocalFrame = new THREE.Group()
  claspLocalFrame.position.set(0, -0.49, -3.38)
  claspLocalFrame.rotation.x = -0.44
  claspGroup.add(claspLocalFrame)

  // 表扣连接横轴
  const claspHingeBar = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 1.32, 18)),
    steelPolishedMat()
  )
  claspHingeBar.rotation.z = Math.PI / 2
  registerMesh('clasp', claspHingeBar)
  claspLocalFrame.add(claspHingeBar)

  // 左右两侧倒角金属扣框臂
  const claspSideArmGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.62))
  for (const sideX of [-0.64, 0.64]) {
    const arm = new THREE.Mesh(claspSideArmGeo, steelBrushedMat())
    arm.position.set(sideX, 0.01, -0.29)
    registerMesh('clasp', arm)
    claspLocalFrame.add(arm)
  }

  // 前端加宽表扣横梁（含微凹扣针槽视觉层次）
  const claspFrontCrossbar = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.39, 0.125, 0.15)),
    steelPolishedMat()
  )
  claspFrontCrossbar.position.set(0, 0.015, -0.58)
  registerMesh('clasp', claspFrontCrossbar)
  claspLocalFrame.add(claspFrontCrossbar)

  // 中央活动扣针（Tang Pin）+ 针座轴套
  const pinCollar = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 16)),
    steelBrushedMat()
  )
  pinCollar.rotation.z = Math.PI / 2
  registerMesh('clasp', pinCollar)
  claspLocalFrame.add(pinCollar)

  const bucklePin = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.085, 0.045, 0.64)), steelPolishedMat())
  bucklePin.position.set(0, 0.055, -0.3)
  bucklePin.rotation.x = 0.09
  registerMesh('clasp', bucklePin)
  claspLocalFrame.add(bucklePin)

  // 表扣放大点击热区（方便手机端一眼点中末端表扣）
  const claspHitBox = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.65, 0.45, 0.85)),
    new THREE.MeshBasicMaterial({ visible: false })
  )
  claspHitBox.position.set(0, 0.02, -0.3)
  registerMesh('clasp', claspHitBox, true)
  claspLocalFrame.add(claspHitBox)

  // =========================================================================
  // 8. 机芯 (movement)：镂空窗口主夹板 + 发条盒 + 传动齿轮系 + 桥板/红宝石 + 镂空刻度指针圈
  // =========================================================================
  const movementGroup = initPartGroup('movement')
  const plateMat = () =>
    createPartMat({
      color: 0x64748b,
      metalness: 0.72,
      roughness: 0.34
    })
  const bridgeMat = () =>
    createPartMat({
      color: 0x94a3b8,
      metalness: 0.78,
      roughness: 0.28
    })
  const brassGearMat = () =>
    createPartMat({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.24
    })
  const rubyMat = () =>
    createPartMat({
      color: 0xe11d48,
      metalness: 0.2,
      roughness: 0.15
    })
  const bluedScrewMat = () =>
    createPartMat({
      color: 0x2563eb,
      metalness: 0.85,
      roughness: 0.2
    })

  const mainplateShape = new THREE.Shape()
  mainplateShape.absarc(0, 0, 1.18, 0, Math.PI * 2, false)
  const balanceCutout = new THREE.Path()
  balanceCutout.absarc(-0.38, -0.52, 0.42, 0, Math.PI * 2, true)
  mainplateShape.holes.push(balanceCutout)

  const mainplateGeo = trackGeo(
    new THREE.ExtrudeGeometry(mainplateShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.012,
      bevelThickness: 0.012
    })
  )
  const mainplate = new THREE.Mesh(mainplateGeo, plateMat())
  mainplate.rotation.x = -Math.PI / 2
  mainplate.position.y = -0.066
  registerMesh('movement', mainplate)
  movementGroup.add(mainplate)

  const barrel = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.13, 36)),
    createPartMat({ color: 0xcbd5e1, metalness: 0.82, roughness: 0.25 })
  )
  barrel.position.set(0.54, -0.025, -0.46)
  registerMesh('movement', barrel)
  movementGroup.add(barrel)

  // Ratchet and bearing details remain visible when the dial lifts off.
  const ratchet = new THREE.Group()
  ratchet.position.set(0.54, 0.05, -0.46)
  movementGroup.add(ratchet)
  for (const r of [0.145, 0.29, 0.37]) {
    const edge = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(r, 0.009, 6, 64)),
      r < 0.3 ? steelPolishedMat() : brassGearMat()
    )
    edge.rotation.x = -Math.PI / 2
    ratchet.add(registerMesh('movement', edge))
  }
  for (let i = 0; i < 6; i++) {
    const cut = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.105, 0.012, 0.029)), bluedScrewMat())
    cut.geometry.translate(0.214, 0, 0)
    cut.rotation.y = (i * Math.PI) / 3
    ratchet.add(registerMesh('movement', cut))
  }
  const gearMeshes: Array<{ mesh: THREEType.Group; speed: number }> = []
  const createSpokedGear = (radius: number, teethCount: number) => {
    const g = new THREE.Group()
    // Cut the teeth and the web from one brass blank per wheel.
    const shape = new THREE.Shape()
    for (let i = 0; i < teethCount * 4; i++) {
      const angle = (i * Math.PI) / (2 * teethCount)
      const r = radius + (i % 4 < 2 ? 0.019 : -0.019)
      const x = r * Math.cos(angle),
        y = r * Math.sin(angle)
      if (i === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    }
    shape.closePath()
    const hole = new THREE.Path()
    hole.absarc(0, 0, radius - 0.049, 0, Math.PI * 2, true)
    shape.holes.push(hole)
    const rim = new THREE.Mesh(
      trackGeo(new THREE.ExtrudeGeometry(shape, { depth: 0.016, bevelEnabled: false })),
      brassGearMat()
    )
    rim.rotation.x = -Math.PI / 2
    rim.position.y = -0.008
    g.add(registerMesh('movement', rim))
    for (let i = 0; i < 3; i++) {
      const spoke = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(2 * radius - 0.085, 0.014, 0.021)),
        brassGearMat()
      )
      spoke.rotation.y = (i * Math.PI) / 3
      g.add(registerMesh('movement', spoke))
    }
    return g
  }

  const centerWheel = createSpokedGear(0.28, 20)
  centerWheel.position.set(0, 0.052, 0)
  movementGroup.add(centerWheel)
  gearMeshes.push({ mesh: centerWheel, speed: 0.35 })

  const thirdWheel = createSpokedGear(0.196, 14)
  thirdWheel.position.set(-0.42, 0.052, -0.224)
  movementGroup.add(thirdWheel)
  gearMeshes.push({ mesh: thirdWheel, speed: (-0.35 * 20) / 14 })

  const fourthWheel = createSpokedGear(0.168, 12)
  fourthWheel.position.set(-0.76, 0.052, -0.094)
  movementGroup.add(fourthWheel)
  gearMeshes.push({ mesh: fourthWheel, speed: (0.35 * 20) / 12 })

  const upperBridgeShape = new THREE.Shape()
  upperBridgeShape.moveTo(-0.85, 0.08)
  upperBridgeShape.quadraticCurveTo(0, 0.95, 0.92, 0.15)
  upperBridgeShape.quadraticCurveTo(0.88, -0.35, 0.25, -0.25)
  upperBridgeShape.quadraticCurveTo(-0.35, -0.15, -0.85, 0.08)
  const upperBridge = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(upperBridgeShape, {
        depth: 0.055,
        bevelEnabled: true,
        bevelSegments: 1,
        bevelSize: 0.01,
        bevelThickness: 0.01
      })
    ),
    bridgeMat()
  )
  upperBridge.rotation.x = -Math.PI / 2
  upperBridge.position.y = -0.095
  registerMesh('movement', upperBridge)
  movementGroup.add(upperBridge)

  const jewelPositions: Array<[number, number]> = [
    [0, 0],
    [0.54, -0.46],
    [-0.42, -0.224],
    [-0.76, -0.094]
  ]
  const jewelGeo = trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.18, 16))
  for (const [jx, jz] of jewelPositions) {
    const jewel = new THREE.Mesh(jewelGeo, rubyMat())
    jewel.position.set(jx, -0.025, jz)
    registerMesh('movement', jewel)
    movementGroup.add(jewel)
    const setting = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.055, 0.012, 8, 24)), steelPolishedMat())
    setting.rotation.x = Math.PI / 2
    setting.position.set(jx, 0.059, jz)
    movementGroup.add(registerMesh('movement', setting))
  }

  const screwPositions: Array<[number, number]> = [
    [-0.68, -0.32],
    [0.9, 0.08],
    [0.02, -0.85],
    [0.72, 0.45]
  ]
  const screwGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.18, 14))
  for (const [sx, sz] of screwPositions) {
    const screw = new THREE.Mesh(screwGeo, bluedScrewMat())
    screw.position.set(sx, -0.025, sz)
    registerMesh('movement', screw)
    movementGroup.add(screw)
    const slot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.064, 0.004, 0.012)), steelPolishedMat())
    slot.position.y = 0.091
    slot.rotation.y = sx * 4
    screw.add(registerMesh('movement', slot))
  }

  // A removable sunburst dial, with a printed minute track and applied indexes.
  const dial = initPartGroup('dial')
  const hands = initPartGroup('hands')
  const face = document.createElement('canvas')
  face.width = face.height = 1024
  const ctx = face.getContext('2d')!
  ctx.translate(512, 512)
  for (let i = 0; i < 4096; i++) {
    const a = (i * Math.PI) / 2048
    const l = 23 + 10 * Math.cos(2 * a - 0.95) + 2 * Math.sin(i * 137.5)
    ctx.fillStyle = 'hsl(205,57%,' + l + '%)'
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.arc(0, 0, 730, a, a + 0.003)
    ctx.fill()
  }
  ctx.strokeStyle = '#d6b881'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(0, 0, 413, 0, Math.PI * 2)
  ctx.stroke()
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = i % 5 ? '#eff5ff' : '#fcd99c'
    ctx.fillRect(-2, -498, 4, i % 5 ? 14 : 26)
    ctx.rotate(Math.PI / 30)
  }
  ctx.fillStyle = '#f0ddb7'
  ctx.textAlign = 'center'
  ctx.font = '500 29px serif'
  ctx.fillText('A U T O M A T I C', 0, 226)
  ctx.font = '48px serif'
  ctx.fillText('Ⅻ', 0, -338)
  const faceMap = new THREE.CanvasTexture(face)
  faceMap.colorSpace = THREE.SRGBColorSpace
  const faceDisk = new THREE.Mesh(
    trackGeo(new THREE.RingGeometry(0.046, 1.175, 96)),
    createPartMat({ map: faceMap, metalness: 0.28, roughness: 0.39, side: THREE.DoubleSide })
  )
  faceDisk.rotation.x = -Math.PI / 2
  faceDisk.position.y = 0.097
  dial.add(registerMesh('dial', faceDisk))
  const dialProfile = [
    [0.046, 0],
    [1.174, 0],
    [1.174, 0.024],
    [0.046, 0.024],
    [0.046, 0]
  ].map(([r, y]) => new THREE.Vector2(r, y))
  const dialBase = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(dialProfile, 96)), steelBrushedMat())
  dialBase.position.y = 0.068
  dial.add(registerMesh('dial', dialBase))
  const markerGeo = trackGeo(new THREE.BoxGeometry(0.043, 0.014, 0.145))
  for (let h = 0; h < 12; h++) {
    const angle = (h / 12) * Math.PI * 2
    if (h === 0) {
      for (const offset of [-0.032, 0.032]) {
        const m12 = new THREE.Mesh(markerGeo, steelPolishedMat())
        m12.position.set(offset, 0.106, -1.024)
        registerMesh('dial', m12)
        dial.add(m12)
      }
    } else {
      const marker = new THREE.Mesh(markerGeo, steelPolishedMat())
      marker.position.set(Math.sin(angle) * 1.024, 0.106, -Math.cos(angle) * 1.024)
      marker.rotation.y = -angle
      registerMesh('dial', marker)
      dial.add(marker)
    }
  }

  const hourHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.055, 0.018, 0.62)), steelPolishedMat())
  hourHand.geometry.translate(0, 0, -0.24)
  hourHand.position.set(0, 0.125, 0)
  hourHand.rotation.y = (Math.PI / 6) * 2
  registerMesh('hands', hourHand)
  hands.add(hourHand)

  const minuteHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.018, 0.92)), steelPolishedMat())
  minuteHand.geometry.translate(0, 0, -0.38)
  minuteHand.position.set(0, 0.145, 0)
  minuteHand.rotation.y = -(Math.PI / 6) * 2
  registerMesh('hands', minuteHand)
  hands.add(minuteHand)

  for (const [hand, length] of [
    [hourHand, 0.39],
    [minuteHand, 0.61]
  ] as const) {
    const lume = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.024, 0.004, length)),
      createPartMat({ color: 0xfff7cd, roughness: 0.44 })
    )
    lume.position.set(0, 0.01, -length / 2 - 0.112)
    hand.add(registerMesh('hands', lume))
  }
  const seconds = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.016, 0.008, 1.31)),
    createPartMat({ color: 0xff7734 })
  )
  seconds.geometry.translate(0, 0, -0.4)
  seconds.position.y = 0.166
  hands.add(registerMesh('hands', seconds))
  const centerPinion = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.059, 0.059, 0.118, 20)),
    brassGearMat()
  )
  centerPinion.position.set(0, 0.13, 0)
  registerMesh('hands', centerPinion)
  hands.add(centerPinion)

  // =========================================================================
  // 9. 摆轮 (balance-wheel)：7点位镂空窗金色往复飞轮 + 砝码钉 + 摆轮夹板
  // =========================================================================
  const BALANCE_X = -0.38
  const BALANCE_Z = 0.52

  const balanceGroup = initPartGroup('balance-wheel')
  const balanceSpinGroup = new THREE.Group()
  balanceGroup.add(balanceSpinGroup)

  const goldBalanceMat = () =>
    createPartMat({
      color: 0xf59e0b,
      metalness: 0.88,
      roughness: 0.18
    })

  const balanceRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.31, 0.032, 16, 48)), goldBalanceMat())
  balanceRim.rotation.x = Math.PI / 2
  registerMesh('balance-wheel', balanceRim)
  balanceSpinGroup.add(balanceRim)

  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.3, 0.02, 0.03)), goldBalanceMat())
    spoke.geometry.translate(0.15, 0, 0)
    spoke.rotation.y = (i / 3) * Math.PI * 2
    registerMesh('balance-wheel', spoke)
    balanceSpinGroup.add(spoke)
  }

  const weightGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.045, 10))
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const wPin = new THREE.Mesh(weightGeo, goldBalanceMat())
    wPin.rotation.z = Math.PI / 2
    wPin.rotation.y = -a
    wPin.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34)
    registerMesh('balance-wheel', wPin)
    balanceSpinGroup.add(wPin)
  }

  const balanceStaff = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.15, 14)),
    steelPolishedMat()
  )
  registerMesh('balance-wheel', balanceStaff)
  balanceGroup.add(balanceStaff)

  const balanceBridgeGroup = new THREE.Group()
  balanceGroup.add(balanceBridgeGroup)

  const balanceBridge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.46, 0.032, 0.11)), bridgeMat())
  balanceBridge.position.set(-0.18, -0.072, 0.12)
  balanceBridge.rotation.y = 0.55
  registerMesh('balance-wheel', balanceBridge)
  balanceBridgeGroup.add(balanceBridge)

  const balanceJewel = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.045, 16)),
    rubyMat()
  )
  balanceJewel.position.set(0, -0.072, 0)
  registerMesh('balance-wheel', balanceJewel)
  balanceBridgeGroup.add(balanceJewel)

  const balanceHitRing = new THREE.Mesh(
    trackGeo(new THREE.RingGeometry(0.185, 0.37, 32)),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  )
  balanceHitRing.rotation.x = -Math.PI / 2
  registerMesh('balance-wheel', balanceHitRing, true)
  balanceGroup.add(balanceHitRing)

  // =========================================================================
  // 10. 游丝 (hairspring)：同轴阿基米德螺旋细簧，呼吸式收放动画
  // =========================================================================
  const hairspringGroup = initPartGroup('hairspring')
  const hairspringBreathGroup = new THREE.Group()
  hairspringGroup.add(hairspringBreathGroup)

  const hairspringMat = () =>
    createPartMat({
      color: 0x38bdf8,
      metalness: 0.72,
      roughness: 0.2
    })

  const spiralPoints: THREEType.Vector3[] = []
  // 终止角 4.405 圈（145.8°）使外端精确落于摆轮夹板中轴正上方，便于外桩直接衔接夹板
  const turns = 4.405
  const totalSteps = 150
  const rInner = 0.038
  const rOuter = 0.175
  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps
    const theta = t * turns * Math.PI * 2
    const r = rInner + (rOuter - rInner) * t
    spiralPoints.push(new THREE.Vector3(Math.cos(theta) * r, 0, Math.sin(theta) * r))
  }
  const spiralCurve = new THREE.CatmullRomCurve3(spiralPoints)
  const hairspringTube = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(spiralCurve, 160, 0.0085, 8, false)),
    hairspringMat()
  )
  registerMesh('hairspring', hairspringTube)
  hairspringBreathGroup.add(hairspringTube)

  const collet = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.026, 16)),
    hairspringMat()
  )
  registerMesh('hairspring', collet)
  hairspringGroup.add(collet)

  // 外桩向下延伸锚入摆轮夹板内侧（装配态游丝 y=-0.044，外桩跨 [-0.081, -0.035]，夹板跨 [-0.098, -0.066]）
  const stud = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.042, 0.046, 0.042)), hairspringMat())
  const lastPt = spiralPoints[spiralPoints.length - 1]
  stud.position.set(lastPt.x, -0.014, lastPt.z)
  stud.rotation.y = 0.55
  registerMesh('hairspring', stud)
  hairspringGroup.add(stud)

  const hairspringHitDisk = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24)),
    new THREE.MeshBasicMaterial({ visible: false })
  )
  registerMesh('hairspring', hairspringHitDisk, true)
  hairspringGroup.add(hairspringHitDisk)

  // =========================================================================
  // 11. 自动陀 (rotor)：背面中央轴承 + 半圆形镂空偏心重锤 + 玫瑰金配重外弧
  // =========================================================================
  const rotorGroup = initPartGroup('rotor')
  const rotorSpinGroup = new THREE.Group()
  const DEFAULT_ROTOR_ANGLE = -Math.PI * 0.42
  rotorSpinGroup.rotation.y = DEFAULT_ROTOR_ANGLE
  rotorGroup.add(rotorSpinGroup)

  const rotorBodyShape = new THREE.Shape()
  rotorBodyShape.absarc(0, 0, 1.02, -Math.PI * 0.48, Math.PI * 0.48, false)
  rotorBodyShape.lineTo(0, 0.18)
  rotorBodyShape.absarc(0, 0, 0.18, Math.PI * 0.5, -Math.PI * 0.5, true)
  rotorBodyShape.closePath()

  for (const sign of [-1, 1]) {
    const win = new THREE.Path()
    const aStart = sign > 0 ? 0.16 : -0.41 * Math.PI
    const aEnd = sign > 0 ? 0.41 * Math.PI : -0.16
    win.absarc(0, 0, 0.78, aStart, aEnd, false)
    win.absarc(0, 0, 0.34, aEnd, aStart, true)
    win.closePath()
    rotorBodyShape.holes.push(win)
  }

  const rotorPlate = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(rotorBodyShape, {
        depth: 0.042,
        bevelEnabled: true,
        bevelSegments: 1,
        bevelSize: 0.008,
        bevelThickness: 0.008
      })
    ),
    createPartMat({
      color: 0xcbd5e1,
      metalness: 0.85,
      roughness: 0.22
    })
  )
  rotorPlate.rotation.x = -Math.PI / 2
  registerMesh('rotor', rotorPlate)
  rotorSpinGroup.add(rotorPlate)

  const heavyRimShape = new THREE.Shape()
  heavyRimShape.absarc(0, 0, 1.09, -Math.PI * 0.48, Math.PI * 0.48, false)
  heavyRimShape.absarc(0, 0, 0.94, Math.PI * 0.48, -Math.PI * 0.48, true)
  heavyRimShape.closePath()

  const rotorHeavyRim = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(heavyRimShape, {
        depth: 0.068,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.01,
        bevelThickness: 0.01
      })
    ),
    createPartMat({
      color: 0xd97706,
      metalness: 0.88,
      roughness: 0.2
    })
  )
  rotorHeavyRim.rotation.x = -Math.PI / 2
  rotorHeavyRim.position.y = -0.012
  registerMesh('rotor', rotorHeavyRim)
  rotorSpinGroup.add(rotorHeavyRim)

  const bearingHub = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.19, 0.19, 0.075, 28)),
    steelPolishedMat()
  )
  bearingHub.position.y = -0.02
  registerMesh('rotor', bearingHub)
  rotorSpinGroup.add(bearingHub)

  const ballGeo = trackGeo(new THREE.SphereGeometry(0.022, 10, 10))
  const ballMat = createPartMat({ color: 0xf8fafc, metalness: 0.3, roughness: 0.15 })
  for (let b = 0; b < 7; b++) {
    const ba = (b / 7) * Math.PI * 2
    const ball = new THREE.Mesh(ballGeo, ballMat)
    ball.position.set(Math.cos(ba) * 0.115, -0.058, Math.sin(ba) * 0.115)
    registerMesh('rotor', ball)
    rotorSpinGroup.add(ball)
  }

  // =========================================================================
  // 展开插值、外壳透视与强对比度高亮描边系统
  // =========================================================================
  let currentExplode = 0
  let currentShellGhost = 0
  let currentSelected: PartId | null = null
  let animElapsed = 0
  let adjustment = 0
  let rotorVelocity = 0
  const baseCoil = hairspringTube.geometry.attributes.position.array.slice()
  function spinRotor(amount: number) {
    rotorVelocity = THREE.MathUtils.clamp(rotorVelocity + amount, -9, 9)
  }
  // turn is the increment since the last frame, in fractions of one operation.
  function moveCrown(action: CrownAction, turn: number, lift: number) {
    grip.position.x = 0.18 * lift
    windingStem.position.x = -0.26 + grip.position.x
    const rotation = turn * (action === 'wind' ? Math.PI * 1.5 : Math.PI)
    crownGroup.rotation.x += rotation
    if (action === 'time') adjustment += turn * 600
    else ratchet.rotation.y += rotation / 4
  }
  const isolate: WatchTeachingModel['isolate'] = (id, macro) => {
    rotorSpinGroup.visible = !macro
    balanceBridgeGroup.visible = !macro
    for (const [part, group] of partGroups)
      group.visible = !id || id === part || (id === 'case-overall' && CASE_OVERALL_SUBPARTS.includes(part))
  }
  const cuttingPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)
  const section: WatchTeachingModel['section'] = (active) => {
    for (const mat of materials) {
      mat.clippingPlanes = active ? [cuttingPlane] : null
      mat.needsUpdate = true
    }
  }
  function anchor(parent: THREEType.Object3D, x: number, y: number, z: number) {
    const point = new THREE.Object3D()
    point.position.set(x, y, z)
    parent.add(point)
    return point
  }
  const anchors = {
    'mid-case': anchor(midCaseGroup, -1.48, 0.12, 0.22),
    bezel: anchor(bezelGroup, -1.19, 0.32, -0.54),
    'spring-bar': anchor(lowerBar.bar, 0, 0.05, 0),
    dial: anchor(dial, -0.58, 0.098, 0.47),
    hands: anchor(minuteHand, 0, 0.015, -0.56),
    crystal: anchor(crystalGroup, 0.36, 0.058, -0.63),
    'case-back': anchor(caseBackGroup, -1.09, -0.02, -0.35),
    crown: anchor(crownHead, 0, -0.07, 0),
    strap: anchor(strapBottomSub, 0, -0.1, 2.33),
    clasp: anchor(claspLocalFrame, 0, 0, -0.51),
    lugs: anchor(lugsBottomSub, 0.86, 0.03, 1.61),
    movement: anchor(movementGroup, 0.46, 0.055, -0.39),
    rotor: anchor(rotorSpinGroup, 0.91, 0, 0),
    'balance-wheel': anchor(balanceGroup, 0.31, 0, 0),
    hairspring: anchor(hairspringGroup, -0.092, 0, 0.03)
  }

  // 高对比度青蓝自发光 + 亮色提亮，配合未选中部件 X 光透视压暗（opacity 0.17）
  const highlightEmissive = new THREE.Color(0x06b6d4)
  const selectedTintBoost = new THREE.Color(0x67e8f9)
  const zeroColor = new THREE.Color(0x000000)
  const scratchColor = new THREE.Color()
  const dimTargetColor = new THREE.Color(0x0f172a)

  const applyHighlightVisuals = () => {
    const activeSet = new Set<PhysicalPartId>()
    if (currentSelected === 'case-overall') {
      for (const sub of CASE_OVERALL_SUBPARTS) {
        if (sub !== 'case-overall') activeSet.add(sub)
      }
    } else if (currentSelected) {
      activeSet.add(currentSelected)
    }

    const hasSelection = activeSet.size > 0
    sharedEdgeMat.opacity = 0.42
    for (const [partId, meshes] of partMeshes.entries()) {
      const isSelected = activeSet.has(partId)
      const isShell = SHELL_PARTS.has(partId)
      const ghostAmount = isShell && !isSelected ? currentShellGhost : 0

      for (const mesh of meshes) {
        const mat = mesh.material as THREEType.MeshStandardMaterial
        const base = mesh.userData.baseMat as BaseMatState
        const edgeLines = mesh.userData.edgeLines as THREEType.LineSegments | undefined

        if (edgeLines) {
          edgeLines.visible = isSelected && mesh !== hairspringTube && partId !== 'hands'
        }

        scratchColor.setHex(base.colorHex)

        if (isSelected) {
          // 提亮深色材质（如深灰表带、夹板），叠加高亮青色自发光与环境反射增强
          scratchColor.lerp(selectedTintBoost, 0.13)
          mat.color.copy(scratchColor)
          mat.emissive.copy(highlightEmissive)
          const baseGlow = mesh === faceDisk || partId === 'hands' ? 0 : base.transparent ? 0.46 : 0.13
          mat.emissiveIntensity = baseGlow
          mat.envMapIntensity = 1.35

          const selOpacity = base.transparent ? Math.max(base.opacity, 0.78) : 1
          if (mat.transparent !== base.transparent || mat.depthWrite !== true) {
            mat.transparent = base.transparent
            mat.depthWrite = true
            mat.needsUpdate = true
          }
          mat.opacity = selOpacity
          mesh.renderOrder = 1
        } else if (hasSelection) {
          // 未选中部件显著退居背景（17% X光半透明轮廓 + 抑制高光反射），突出选中主角
          scratchColor.lerp(dimTargetColor, 0.68)
          mat.color.copy(scratchColor)
          mat.emissive.copy(zeroColor)
          mat.emissiveIntensity = 0
          mat.envMapIntensity = 0.14

          const dimmedOpacity =
            ghostAmount > 0.01
              ? THREE.MathUtils.lerp(0.17, 0.06, ghostAmount)
              : base.transparent
                ? Math.min(base.opacity, 0.12)
                : 0.17

          if (!mat.transparent || mat.depthWrite) {
            mat.transparent = true
            mat.depthWrite = false
            mat.needsUpdate = true
          }
          mat.opacity = dimmedOpacity
          mesh.renderOrder = 2
        } else {
          // 无选中状态：恢复真实金属与玻璃质感
          mat.color.copy(scratchColor)
          mat.emissive.copy(zeroColor)
          mat.emissiveIntensity = 0
          mat.envMapIntensity = base.envMapIntensity

          const targetOpacity =
            ghostAmount > 0.01 ? THREE.MathUtils.lerp(base.opacity, 0.07, ghostAmount) : base.opacity
          const shouldBeTransparent = base.transparent || ghostAmount > 0.01
          const nextDepthWrite = ghostAmount > 0.2 ? false : base.depthWrite

          if (mat.transparent !== shouldBeTransparent || mat.depthWrite !== nextDepthWrite) {
            mat.transparent = shouldBeTransparent
            mat.depthWrite = nextDepthWrite
            mat.needsUpdate = true
          }
          mat.opacity = targetOpacity
          mesh.renderOrder = 0
        }
      }
    }
  }

  const setState = (opts: { explode: number; shellGhost: number; selectedPart: PartId | null }) => {
    const t = THREE.MathUtils.clamp(opts.explode, 0, 1)
    currentExplode = t
    currentShellGhost = THREE.MathUtils.clamp(opts.shellGhost, 0, 1)
    currentSelected = opts.selectedPart
    const stage = (start: number, end: number) => THREE.MathUtils.smoothstep(t, start, end)
    const band = stage(0.035, 0.18),
      shell = stage(0.16, 0.32),
      glass = stage(0.28, 0.42)
    const back = stage(0.5, 0.65),
      weight = stage(0.63, 0.79),
      core = stage(0.77, 1)
    // Hide only the display surfaces in movement view. Keep solo visibility
    // on the parent groups, which is controlled independently by isolate().
    for (const group of [dial, hands]) {
      for (const child of group.children) child.visible = currentShellGhost < 0.5
    }
    dial.position.y = 0.31 * stage(0.46, 0.52)
    hands.position.y = 0.61 * stage(0.41, 0.49)
    // 按装配关系执行轴向与径向爆炸插值（中壳 -> 表耳 -> 表带 -> 表扣 依次拉开）
    crystalGroup.position.y = 0.28 + 1.08 * shell + 0.86 * glass
    bezelGroup.position.y = 1.08 * shell + 0.39 * stage(0.32, 0.42)
    const contraction = stage(0, 0.035) - stage(0.12, 0.18)
    for (const { tip, sign } of tips) tip.position.x = sign * (0.65 - 0.15 * contraction)
    const separation = stage(0.065, 0.18)
    const barZ = 1.72 + 0.65 * separation + 0.12 * shell
    bars.position.y = 1.08 * shell - 0.03
    upperBar.bar.position.z = -barZ
    lowerBar.bar.position.z = barZ
    upperBar.hit.visible = lowerBar.hit.visible = separation > 0.5
    upperBar.bar.visible = currentSelected !== 'spring-bar'
    midCaseGroup.position.set(0, THREE.MathUtils.lerp(0, 1.08, shell), 0)

    lugsGroup.position.set(0, THREE.MathUtils.lerp(0, 1.08, shell), 0)
    lugsTopSub.position.set(0, 0, THREE.MathUtils.lerp(0, -0.26, shell))
    lugsBottomSub.position.set(0, 0, THREE.MathUtils.lerp(0, 0.26, shell))

    strapGroup.position.set(0, THREE.MathUtils.lerp(0, 1.08, shell), 0)
    strapTopSub.position.set(0, 0, THREE.MathUtils.lerp(0, -1.15, band))
    strapBottomSub.position.set(0, 0, THREE.MathUtils.lerp(0, 1.15, band))

    claspGroup.position.set(0, THREE.MathUtils.lerp(0, 1.02, shell), THREE.MathUtils.lerp(0, -1.6, band))

    crownGroup.position.set(THREE.MathUtils.lerp(1.56, 2.62, shell), 0.01, 0)
    movementGroup.position.set(0, 0, 0)

    // 真实装配层级（由表盘侧至底盖侧）：主夹板 -> 摆轮 -> 游丝与外桩 -> 摆轮夹板 -> 自动陀 -> 底盖
    balanceGroup.position.set(BALANCE_X, THREE.MathUtils.lerp(-0.01, -0.34, core), BALANCE_Z)
    balanceBridgeGroup.position.set(0, THREE.MathUtils.lerp(0, -0.408, core), 0)
    hairspringGroup.position.set(BALANCE_X, THREE.MathUtils.lerp(-0.044, -0.58, core), BALANCE_Z)
    rotorGroup.position.set(0, THREE.MathUtils.lerp(-0.155, -1.12, weight), 0)
    caseBackGroup.position.set(0, THREE.MathUtils.lerp(-0.285, -1.85, back), 0)

    applyHighlightVisuals()
  }

  const getRaycastTargets = (): THREEType.Object3D[] => {
    if (currentShellGhost > 0.5) {
      return allPickables.filter((m) => !SHELL_PARTS.has(m.userData.partId))
    }
    return allPickables
  }

  const stepAnimation = (dt: number, advanceMechanism: boolean): boolean => {
    const clampedDt = Math.min(dt, 0.05)
    let changed = false

    if (advanceMechanism) {
      animElapsed += clampedDt

      const swingPhase = Math.sin(animElapsed * Math.PI * 6)
      balanceSpinGroup.rotation.y = swingPhase * 2.1
      // Twist the tube around its collet, fixing the stud at the outer end.
      const vertices = hairspringTube.geometry.attributes.position
      for (let i = 0; i < vertices.count; i += 9) {
        const t = Math.floor(i / 9) / 160
        const twist = balanceSpinGroup.rotation.y * (1 - t)
        const scale = 1 - 0.05 * swingPhase * Math.sin(t * Math.PI)
        const c = Math.cos(twist) * scale,
          s = Math.sin(twist) * scale
        for (let j = i; j < i + 9; j++) {
          const x = baseCoil[3 * j],
            z = baseCoil[3 * j + 2]
          vertices.setXYZ(j, x * c + z * s, baseCoil[3 * j + 1], z * c - x * s)
        }
      }
      vertices.needsUpdate = true
      rotorVelocity +=
        (-3.5 * Math.sin(rotorSpinGroup.rotation.y - DEFAULT_ROTOR_ANGLE) - 1.3 * rotorVelocity) * clampedDt
      rotorSpinGroup.rotation.y += rotorVelocity * clampedDt
      ratchet.rotation.y += Math.abs(rotorVelocity) * clampedDt * 0.16
      for (const g of gearMeshes) {
        g.mesh.rotation.y += clampedDt * g.speed
      }
      changed = true
    }

    const elapsed = 36638 + animElapsed
    const clock = elapsed + adjustment
    seconds.rotation.y = (-elapsed * Math.PI) / 30
    minuteHand.rotation.y = (-clock * Math.PI) / 1800
    hourHand.rotation.y = (-clock * Math.PI) / 21600
    return changed
  }

  const resetAnimationPose = () => {
    animElapsed = 0
    adjustment = 0
    rotorVelocity = 0
    moveCrown('wind', 0, 0)
    crownGroup.rotation.x = ratchet.rotation.y = 0
    hairspringTube.geometry.attributes.position.array.set(baseCoil)
    hairspringTube.geometry.attributes.position.needsUpdate = true

    balanceSpinGroup.rotation.y = 0
    hairspringBreathGroup.scale.set(1, 1, 1)
    hairspringBreathGroup.rotation.y = 0
    rotorSpinGroup.rotation.y = DEFAULT_ROTOR_ANGLE
    for (const g of gearMeshes) {
      g.mesh.rotation.y = 0
    }
    setState({ explode: currentExplode, shellGhost: currentShellGhost, selectedPart: currentSelected })
  }

  const dispose = () => {
    faceMap.dispose()
    for (const g of geometries) g.dispose()
    for (const m of materials) m.dispose()
    allPickables.length = 0
    partGroups.clear()
    partMeshes.clear()
  }

  setState({ explode: 0, shellGhost: 0, selectedPart: null })

  return {
    root,
    anchors,
    spinRotor,
    moveCrown,
    isolate,
    section,
    getRaycastTargets,
    setState,
    stepAnimation,
    resetAnimationPose,
    dispose
  }
}
