'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const LAYERS = [
  { name: 'MOUNTAIN SPRING',  label: 'Central Bank injects money here',    radius: 0,   color: '#c8e8ff', height: 3.5 },
  { name: 'UPSTREAM BANKS',   label: 'First-access: buy at old prices',    radius: 2.2, color: '#4a90d9', height: 2.8 },
  { name: 'FINANCIAL MKTS',   label: 'Asset prices inflate immediately',   radius: 3.8, color: '#3a7abf', height: 2.2 },
  { name: 'CORPORATIONS',     label: 'Cheap credit, acquisitions start',   radius: 5.2, color: '#5a8a40', height: 1.5 },
  { name: 'HIGH-INCOME EARNERS', label: 'Asset appreciation captured',    radius: 6.5, color: '#8a7030', height: 0.9 },
  { name: 'WAGE EARNERS',     label: 'Wages rise — months later',         radius: 7.7, color: '#9a5030', height: 0.4 },
  { name: 'DELTA / SEA',      label: 'Consumers see only higher prices',  radius: 9.0, color: '#7a3820', height: 0 },
]

function RiverStream({ fromRadius, toRadius, fromH, toH, color }: {
  fromRadius: number; toRadius: number; fromH: number; toH: number; color: string
}) {
  const ref = useRef<THREE.Mesh>(null)
  const idx = LAYERS.findIndex((l) => l.radius === toRadius)

  useFrame((state) => {
    if (!ref.current) return
    const delay = (idx ?? 0) * 0.6
    const pulse = Math.max(0, Math.sin(state.clock.elapsedTime * 1.2 - delay))
    ;(ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.1 + pulse * 0.7
    ;(ref.current.material as THREE.MeshStandardMaterial).opacity = 0.5 + pulse * 0.4
  })

  // Arc between rings
  const pts = useMemo(() => {
    const arr = []
    const steps = 18
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const r = fromRadius + (toRadius - fromRadius) * t
      const h = fromH + (toH - fromH) * t
      arr.push(new THREE.Vector3(r, h, 0))
    }
    return arr
  }, [fromRadius, toRadius, fromH, toH])

  return (
    <mesh ref={ref} rotation={[0, 0, 0]}>
      <tubeGeometry args={[new THREE.CatmullRomCurve3(pts), 20, 0.07, 6]} />
      <meshStandardMaterial
        color={color}
        emissive={new THREE.Color(color)}
        emissiveIntensity={0.2}
        transparent
        opacity={0.7}
        roughness={0.1}
      />
    </mesh>
  )
}

function RingLayer({ layer }: { layer: typeof LAYERS[0] }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    const idx = LAYERS.indexOf(layer)
    const delay = idx * 0.65
    const pulse = Math.max(0, Math.sin(state.clock.elapsedTime * 1.2 - delay))
    ;(ref.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.08 + pulse * 0.45
  })

  if (layer.radius === 0) {
    // Mountain spring source
    return (
      <group position={[0, layer.height, 0]}>
        <mesh ref={ref} position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color={layer.color} emissive={new THREE.Color(layer.color)} emissiveIntensity={0.5} roughness={0.2} />
        </mesh>
        <pointLight position={[0, 0.5, 0]} intensity={2} color={layer.color} distance={4} />
        <Text position={[0.6, 0.5, 0]} fontSize={0.22} color={layer.color} anchorX="left">{layer.name}</Text>
        <Text position={[0.6, 0.18, 0]} fontSize={0.15} color="#6a8090" anchorX="left">{layer.label}</Text>
      </group>
    )
  }

  return (
    <group position={[0, layer.height, 0]}>
      <mesh ref={ref}>
        <torusGeometry args={[layer.radius, 0.055, 12, 96]} />
        <meshStandardMaterial color={layer.color} emissive={new THREE.Color(layer.color)} emissiveIntensity={0.15} roughness={0.3} />
      </mesh>
      <Text position={[layer.radius + 0.5, 0, 0]} fontSize={0.2} color={layer.color} anchorX="left">{layer.name}</Text>
      <Text position={[layer.radius + 0.5, -0.28, 0]} fontSize={0.14} color="#6a7a6a" anchorX="left">{layer.label}</Text>
    </group>
  )
}

function Scene() {
  return (
    <group rotation={[0.25, 0, 0]}>
      <ambientLight intensity={0.4} color="#c8e8ff" />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#fff8e0" />

      {LAYERS.map((layer) => (
        <RingLayer key={layer.name} layer={layer} />
      ))}

      {LAYERS.slice(0, -1).map((layer, i) => (
        <RiverStream
          key={i}
          fromRadius={layer.radius}
          toRadius={LAYERS[i + 1].radius}
          fromH={layer.height}
          toH={LAYERS[i + 1].height}
          color={LAYERS[i + 1].color}
        />
      ))}

      <Text position={[0, 5.2, 0]} fontSize={0.42} color="#4a90d9" anchorX="center">
        THE CANTILLON RIVER
      </Text>
      <Text position={[0, 4.65, 0]} fontSize={0.18} color="#385060" anchorX="center">
        new money flows downhill — losing strength at every bend
      </Text>
    </group>
  )
}

export default function RiverFlow() {
  return (
    <Canvas camera={{ position: [2, 4, 16], fov: 52 }}>
      <color attach="background" args={['#06101a']} />
      <Scene />
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </Canvas>
  )
}
