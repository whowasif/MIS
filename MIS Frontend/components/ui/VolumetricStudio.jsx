import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Canvas } from '@react-three/fiber'
import { SpotLight } from '@react-three/drei'
import styles from './volumetric-studio.module.css'

const METAL_NOISE =
  'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")'

const GRAIN_NOISE =
  'url("data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22g%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23g)%22/%3E%3C/svg%3E")'

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'
const DEFAULT_SPOTS = [35, 50, 65]

function Room({
  backWall = {
    tl: [22, 10],
    tr: [78, 10],
    br: [78, 70],
    bl: [22, 70],
  },
  lightsOn = true,
  intensity = 1,
  lightColor = '230,240,255',
  spots = DEFAULT_SPOTS,
  vignette = 0.55,
  isFlickering = false,
}) {
  const { tl, tr, br, bl } = backWall
  const poly = useMemo(
    () => (pts) => `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`,
    [],
  )

  return (
    <div aria-hidden className={styles.room}>
      <div
        className={styles.layer}
        style={{
          clipPath: poly([tl, tr, br, bl]),
          background: 'linear-gradient(to bottom, rgba(20,20,22,1) 0%, rgba(8,8,10,1) 100%)',
        }}
      />
      <div
        className={styles.layer}
        style={{
          clipPath: poly([[0, 0], [100, 0], tr, tl]),
          background: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 100%)',
        }}
      />
      <div
        className={styles.layer}
        style={{
          clipPath: poly([[0, 0], tl, bl, [0, 100]]),
          background: 'linear-gradient(to right, rgba(8,8,10,1) 0%, rgba(18,18,20,1) 70%, rgba(26,26,28,1) 100%)',
        }}
      />
      <div
        className={styles.layer}
        style={{
          clipPath: poly([[100, 0], tr, br, [100, 100]]),
          background: 'linear-gradient(to left, rgba(8,8,10,1) 0%, rgba(18,18,20,1) 70%, rgba(26,26,28,1) 100%)',
        }}
      />
      <div
        className={styles.layer}
        style={{
          clipPath: poly([[0, 100], [100, 100], br, bl]),
          background: 'linear-gradient(to top, rgba(15,15,17,1) 0%, rgba(6,6,8,1) 100%)',
        }}
      />

      <svg className={styles.svg}>
        <defs>
          <linearGradient id="vs-baseGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="20%" stopColor="white" stopOpacity="0.5" />
            <stop offset="80%" stopColor="white" stopOpacity="0.5" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="vs-vGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={`${bl[0]}%`}
          y1={`${bl[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="5"
          style={{ filter: 'blur(3px)' }}
        />
        <line
          x1={`${bl[0]}%`}
          y1={`${bl[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke="url(#vs-baseGrad)"
          strokeWidth="1"
        />
        <line
          x1={`${tl[0]}%`}
          y1={`${tl[1]}%`}
          x2={`${bl[0]}%`}
          y2={`${bl[1]}%`}
          stroke="url(#vs-vGrad)"
          strokeWidth="1"
        />
        <line
          x1={`${tr[0]}%`}
          y1={`${tr[1]}%`}
          x2={`${br[0]}%`}
          y2={`${br[1]}%`}
          stroke="url(#vs-vGrad)"
          strokeWidth="1"
        />
      </svg>

      <div
        className={styles.lightWash}
        style={{
          opacity: lightsOn ? intensity : 0,
          transition: isFlickering ? 'none' : `opacity 700ms ${EASE}`,
        }}
      >
        <div
          className={styles.layer}
          style={{
            clipPath: poly([tl, tr, br, bl]),
            background: spots
              .map(
                (x) =>
                  `radial-gradient(ellipse 25% 40% at ${x}% 68%, rgba(${lightColor},0.15) 0%, transparent 70%)`,
              )
              .join(', '),
          }}
        />
        <div
          className={styles.layer}
          style={{
            clipPath: poly([[0, 0], tl, bl, [0, 100]]),
            background: `radial-gradient(ellipse 40% 50% at 15% 75%, rgba(${lightColor},0.08) 0%, transparent 60%)`,
          }}
        />
        <div
          className={styles.layer}
          style={{
            clipPath: poly([[100, 0], tr, br, [100, 100]]),
            background: `radial-gradient(ellipse 40% 50% at 85% 75%, rgba(${lightColor},0.08) 0%, transparent 60%)`,
          }}
        />
        <div
          className={styles.layer}
          style={{
            clipPath: poly([[0, 100], [100, 100], br, bl]),
            background: spots
              .map(
                (x) =>
                  `radial-gradient(ellipse 35% 30% at ${x}% 80%, rgba(${lightColor},0.06) 0%, transparent 60%)`,
              )
              .join(', '),
          }}
        />
      </div>

      <div className={styles.beams}>
        {spots.map((pos, i) => (
          <motion.div
            key={pos}
            initial={{ opacity: 0 }}
            animate={{ opacity: lightsOn ? intensity : 0 }}
            transition={isFlickering ? { duration: 0 } : { delay: i * 0.1, duration: 0.8, ease: 'easeInOut' }}
            className={styles.beam}
            style={{ left: `${pos}%` }}
          >
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }} shadows={false} gl={{ alpha: true }}>
              <ambientLight intensity={0.5} />
              <SpotLight
                distance={12}
                angle={0.25}
                attenuation={6}
                anglePower={5}
                color={`rgb(${lightColor})`}
                position={[0, 4.1, 0]}
                volumetric
                opacity={1}
                radiusTop={0.1}
                radiusBottom={4}
              />
            </Canvas>
          </motion.div>
        ))}
      </div>

      <div className={styles.fixtures}>
        {spots.map((pos) => (
          <div key={pos} className={styles.fixture} style={{ left: `${pos}%` }}>
            <div className={styles.mount}>
              <div className={`${styles.mountDot} ${styles.mountDotTop}`} />
              <div className={`${styles.mountDot} ${styles.mountDotBot}`} />
            </div>
            <div className={styles.stem}>
              <div className={styles.stemBall} />
            </div>
            <div className={styles.head}>
              <div className={styles.headBody}>
                <div className={styles.metal} style={{ backgroundImage: METAL_NOISE }} />
                <div className={styles.rib} />
                <div className={styles.rib} />
                <div className={styles.rib} />
                <div className={styles.rib} />
              </div>
              <div className={styles.lensRing}>
                <div className={`${styles.lens} ${lightsOn ? styles.lensOn : styles.lensOff}`} />
              </div>
              <div className={styles.flapFront}>
                <div className={styles.flapFrontInner} />
              </div>
              <div className={styles.flapBack} />
              <div className={styles.earL} />
              <div className={styles.earR} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.ceilingBlur} />

      <div className={styles.railWrap} style={{ clipPath: poly([[0, 0], [100, 0], tr, tl]) }}>
        <div className={styles.rail}>
          <div className={styles.metal} style={{ backgroundImage: METAL_NOISE }} />
        </div>
      </div>

      <div
        className={styles.vignette}
        style={{
          background: `radial-gradient(ellipse 90% 80% at 50% 45%, transparent 55%, rgba(0,0,0,${vignette}) 100%)`,
        }}
      />
      <div className={styles.grain} style={{ backgroundImage: GRAIN_NOISE }} />
    </div>
  )
}

const VolumetricStudio = ({ className = '', children }) => {
  const [lightsOn, setLightsOn] = useState(false)
  const [isFlickering, setIsFlickering] = useState(true)

  useEffect(() => {
    let mounted = true
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

    const runFlicker = async () => {
      await sleep(600)
      if (!mounted) return
      setLightsOn(true)
      await sleep(100)
      setLightsOn(false)
      await sleep(300)
      setLightsOn(true)
      await sleep(50)
      setLightsOn(false)
      await sleep(200)
      setLightsOn(true)
      await sleep(40)
      setLightsOn(false)
      await sleep(60)
      setLightsOn(true)
      await sleep(40)
      setLightsOn(false)
      await sleep(400)
      if (!mounted) return
      setIsFlickering(false)
      setLightsOn(true)
    }

    runFlicker()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className={`${styles.root}${className ? ` ${className}` : ''}`}>
      <Room
        lightsOn={lightsOn}
        intensity={1}
        lightColor="230,240,255"
        spots={DEFAULT_SPOTS}
        isFlickering={isFlickering}
      />
      <div className={styles.content}>{children}</div>
    </section>
  )
}

export default VolumetricStudio
