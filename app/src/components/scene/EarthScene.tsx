'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sky, OrbitControls } from '@react-three/drei'
import Terrain from './Terrain'
import MarketHub from './MarketHub'
import Landmark from './Landmark'
import { concepts } from '@/data/concepts'

interface EarthSceneProps {
  onSelectConcept: (slug: string) => void
  activeConcept: string | null
}

function TreeLine() {
  // Background tree line along the far ridge
  const trees: [number, number][] = []
  for (let x = -14; x <= 14; x += 2.2 + Math.random() * 0.8) {
    trees.push([x, -13 + Math.random() * 1.5])
  }
  return (
    <>
      {trees.map(([x, z], i) => {
        const h = 0.7 + Math.random() * 0.6
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, h * 0.2, 0]}>
              <cylinderGeometry args={[0.06, 0.1, h * 0.4, 5]} />
              <meshStandardMaterial color="#3a2008" roughness={0.9} />
            </mesh>
            <mesh position={[0, h * 0.65, 0]}>
              <coneGeometry args={[h * 0.35, h, 6]} />
              <meshStandardMaterial color={`hsl(${115 + Math.random() * 20}, 45%, 22%)`} roughness={0.85} />
            </mesh>
          </group>
        )
      })}
    </>
  )
}

function River() {
  // Simple river bed — animated blue ribbon
  const meshRef = useRef<any>(null)
  useFrame((state) => {
    if (meshRef.current) {
      ;(meshRef.current.material as any).opacity = 0.7 + Math.sin(state.clock.elapsedTime * 1.5) * 0.12
    }
  })
  return (
    <mesh ref={meshRef} position={[-5, -0.06, 0]} rotation={[0, 0.35, 0]}>
      <planeGeometry args={[1.1, 22, 1, 40]} />
      <meshStandardMaterial
        color="#4a90d9"
        transparent
        opacity={0.75}
        roughness={0.08}
        metalness={0.3}
        side={2}
      />
    </mesh>
  )
}

function Scene({ onSelectConcept, activeConcept }: EarthSceneProps) {
  return (
    <>
      {/* Sky — warm early morning */}
      <Sky sunPosition={[80, 25, -60]} turbidity={6} rayleigh={0.8} mieCoefficient={0.01} mieDirectionalG={0.85} />

      {/* Lighting */}
      <ambientLight intensity={0.55} color="#ffe8c0" />
      <directionalLight
        position={[15, 20, -10]}
        intensity={1.4}
        color="#fff0d8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-10, 8, 12]} intensity={0.4} color="#c8e0ff" />

      {/* Terrain */}
      <Terrain />
      <River />
      <TreeLine />

      {/* Central market */}
      <MarketHub />

      {/* Concept landmarks */}
      {concepts.map((concept) => (
        <Landmark
          key={concept.slug}
          concept={concept}
          isActive={activeConcept === concept.slug}
          onClick={() => onSelectConcept(concept.slug)}
        />
      ))}
    </>
  )
}

export default function EarthScene({ onSelectConcept, activeConcept }: EarthSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 14, 22], fov: 50 }}
      shadows
      gl={{ antialias: true }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <Scene onSelectConcept={onSelectConcept} activeConcept={activeConcept} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          minDistance={8}
          maxDistance={40}
          maxPolarAngle={Math.PI * 0.52}
          minPolarAngle={0.1}
          autoRotate
          autoRotateSpeed={0.18}
          makeDefault
        />
      </Suspense>
    </Canvas>
  )
}
