'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { Concept, LandmarkType } from '@/types'
import { hillHeight } from './Terrain'

interface LandmarkProps {
  concept: Concept
  isActive: boolean
  onClick: () => void
}

// ─── Individual landmark geometry components ─────────────────────────────────

function BankLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  return (
    <group>
      {/* Main building */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.9, 1.4, 0.7]} />
        <meshStandardMaterial color="#c8bfb0" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Columns */}
      {[-0.28, 0, 0.28].map((x, i) => (
        <mesh key={i} position={[x, 0.55, 0.36]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 1.1, 8]} />
          <meshStandardMaterial color="#e8e0d0" />
        </mesh>
      ))}
      {/* Pediment */}
      <mesh position={[0, 1.52, 0]} castShadow>
        <boxGeometry args={[1.0, 0.22, 0.72]} />
        <meshStandardMaterial color="#b8af9e" roughness={0.7} />
      </mesh>
      {/* Gold dome top */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color={color} emissive={c} emissiveIntensity={active ? 1.2 : hovered ? 0.6 : 0.2} metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

function RiverSourceLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (ref.current) {
      ref.current.position.y = 0.45 + Math.sin(s.clock.elapsedTime * 2.5) * 0.06
    }
  })
  return (
    <group>
      {/* Rock formation */}
      <mesh position={[-0.15, 0.28, 0]} castShadow>
        <dodecahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#7a7060" roughness={0.95} />
      </mesh>
      <mesh position={[0.2, 0.18, 0.1]} castShadow>
        <dodecahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#6a6252" roughness={0.95} />
      </mesh>
      {/* Water droplet */}
      <mesh ref={ref} position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color={color} emissive={new THREE.Color(color)} emissiveIntensity={active ? 1.2 : hovered ? 0.7 : 0.3} transparent opacity={0.85} roughness={0.1} />
      </mesh>
    </group>
  )
}

function FarmLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  return (
    <group>
      {/* Barn body */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[0.8, 0.75, 0.55]} />
        <meshStandardMaterial color="#8b3a2a" roughness={0.85} />
      </mesh>
      {/* Barn roof */}
      <mesh position={[0, 0.85, 0]} castShadow rotation={[0, 0, 0]}>
        <coneGeometry args={[0.58, 0.45, 4]} />
        <meshStandardMaterial color="#6b2a1a" roughness={0.9} />
      </mesh>
      {/* Wheat field patch */}
      {[-0.35, -0.1, 0.15, 0.4, 0.65].map((x, i) => (
        <mesh key={i} position={[x - 0.5, 0.22, 0.55]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.44, 4]} />
          <meshStandardMaterial color={active || hovered ? color : '#d4a017'} emissive={c} emissiveIntensity={active ? 0.6 : 0} />
        </mesh>
      ))}
    </group>
  )
}

function ForestLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  const trees = [
    { x: 0,    z: 0,    h: 0.95, r: 0.34 },
    { x: 0.5,  z: 0.2,  h: 0.7,  r: 0.28 },
    { x: -0.4, z: 0.3,  h: 0.8,  r: 0.3  },
    { x: 0.1,  z: -0.45,h: 0.6,  r: 0.24 },
  ]
  return (
    <group>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, 0, t.z]}>
          <mesh position={[0, t.h * 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.065, t.h * 0.44, 6]} />
            <meshStandardMaterial color="#5a3a10" roughness={0.9} />
          </mesh>
          <mesh position={[0, t.h * 0.7, 0]} castShadow>
            <coneGeometry args={[t.r, t.h * 0.88, 7]} />
            <meshStandardMaterial
              color={active ? color : hovered ? '#4aa040' : '#2d6a28'}
              emissive={c}
              emissiveIntensity={active ? 0.4 : 0}
              roughness={0.85}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function CraneLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const armRef = useRef<THREE.Group>(null)
  useFrame((s) => {
    if (armRef.current) armRef.current.rotation.y = s.clock.elapsedTime * 0.3
  })
  const c = new THREE.Color(color)
  return (
    <group>
      {/* Tower */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.14, 1.6, 0.14]} />
        <meshStandardMaterial color="#d4891f" emissive={c} emissiveIntensity={active ? 0.6 : 0} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Rotating arm */}
      <group ref={armRef} position={[0, 1.65, 0]}>
        <mesh position={[0.5, 0, 0]}>
          <boxGeometry args={[1.05, 0.06, 0.06]} />
          <meshStandardMaterial color="#e8a030" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Hook */}
        <mesh position={[0.9, -0.22, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="#888" metalness={0.9} />
        </mesh>
      </group>
      {/* Concrete base */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <boxGeometry args={[0.5, 0.12, 0.5]} />
        <meshStandardMaterial color="#8a8a7a" roughness={0.9} />
      </mesh>
    </group>
  )
}

function TreeLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  return (
    <group>
      {/* Ancient gnarled trunk */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 1.1, 8]} />
        <meshStandardMaterial color="#4a2a0a" roughness={0.95} />
      </mesh>
      {/* Canopy layers */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.68, 16, 16]} />
        <meshStandardMaterial
          color={active ? color : hovered ? '#5ac050' : '#278027'}
          emissive={c}
          emissiveIntensity={active ? 0.5 : 0}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[-0.35, 1.2, 0.2]} castShadow>
        <sphereGeometry args={[0.38, 12, 12]} />
        <meshStandardMaterial color={active ? color : '#228022'} roughness={0.85} />
      </mesh>
    </group>
  )
}

function CityHallLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  return (
    <group>
      {/* Main block */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.1, 1.1, 0.7]} />
        <meshStandardMaterial color="#c8c0b0" roughness={0.6} />
      </mesh>
      {/* Columns × 4 */}
      {[-0.38, -0.12, 0.12, 0.38].map((x, i) => (
        <mesh key={i} position={[x, 0.45, 0.36]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.9, 8]} />
          <meshStandardMaterial color="#ddd8c8" />
        </mesh>
      ))}
      {/* Pediment */}
      <mesh position={[0, 1.18, 0]}>
        <boxGeometry args={[1.2, 0.25, 0.75]} />
        <meshStandardMaterial color="#b8b0a0" />
      </mesh>
      {/* Flag */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 6]} />
        <meshStandardMaterial color="#9a9080" />
      </mesh>
      <mesh position={[0.22, 2.0, 0]}>
        <planeGeometry args={[0.45, 0.28]} />
        <meshStandardMaterial
          color={active ? color : hovered ? '#aaaaaa' : '#7f8c8d'}
          emissive={c}
          emissiveIntensity={active ? 0.8 : 0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

function StormLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const boltRef  = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (groupRef.current) groupRef.current.rotation.y = s.clock.elapsedTime * 0.4
    if (boltRef.current) {
      const vis = Math.sin(s.clock.elapsedTime * 4) > 0.7
      boltRef.current.visible = vis
    }
  })
  return (
    <group ref={groupRef}>
      {/* Storm cloud layers */}
      {[[-0.25, 0.62, 0.1], [0.22, 0.7, -0.12], [0, 0.85, 0], [-0.15, 0.52, -0.15]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z] as [number, number, number]} castShadow>
          <sphereGeometry args={[0.28 + i * 0.04, 10, 10]} />
          <meshStandardMaterial
            color={active ? '#7030c0' : hovered ? '#5020a0' : '#303040'}
            roughness={0.95}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      {/* Lightning bolt */}
      <mesh ref={boltRef} position={[0, 0.18, 0]}>
        <coneGeometry args={[0.04, 0.55, 3]} />
        <meshStandardMaterial color="#ffe060" emissive="#ffcc00" emissiveIntensity={3} />
      </mesh>
    </group>
  )
}

function HerdLandmark({ color, active, hovered }: { color: string; active: boolean; hovered: boolean }) {
  const c = new THREE.Color(color)
  const positions: [number, number, number][] = [
    [0, 0.12, 0], [0.35, 0.12, 0.2], [-0.3, 0.12, 0.15],
    [0.6, 0.12, -0.1], [-0.55, 0.12, -0.2], [0.2, 0.12, -0.4],
  ]
  return (
    <group>
      {positions.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh castShadow>
            <boxGeometry args={[0.22, 0.15, 0.12]} />
            <meshStandardMaterial
              color={active ? color : hovered ? '#cc8833' : '#8b5a20'}
              emissive={c}
              emissiveIntensity={active ? 0.4 : 0}
            />
          </mesh>
          {/* Head */}
          <mesh position={[0.12, 0.04, 0]} castShadow>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial color="#7a4a18" />
          </mesh>
        </group>
      ))}
      {/* Cliff edge */}
      <mesh position={[0.9, -0.05, 0]}>
        <boxGeometry args={[0.2, 0.1, 0.8]} />
        <meshStandardMaterial color="#7a7060" roughness={0.9} />
      </mesh>
    </group>
  )
}

// ─── Landmark router ─────────────────────────────────────────────────────────

function LandmarkGeometry({ type, color, active, hovered }: {
  type: LandmarkType; color: string; active: boolean; hovered: boolean
}) {
  const props = { color, active, hovered }
  switch (type) {
    case 'bank':     return <BankLandmark {...props} />
    case 'river':    return <RiverSourceLandmark {...props} />
    case 'farm':     return <FarmLandmark {...props} />
    case 'forest':   return <ForestLandmark {...props} />
    case 'crane':    return <CraneLandmark {...props} />
    case 'tree':     return <TreeLandmark {...props} />
    case 'cityhall': return <CityHallLandmark {...props} />
    case 'storm':    return <StormLandmark {...props} />
    case 'herd':     return <HerdLandmark {...props} />
    default:         return null
  }
}

// ─── Main Landmark component ─────────────────────────────────────────────────

export default function Landmark({ concept, isActive, onClick }: LandmarkProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const [lx, , lz] = concept.landmarkPosition
  const groundY = hillHeight(lx, lz)

  useFrame(() => {
    if (!groupRef.current) return
    const targetY = groundY + (isActive ? 0.28 : hovered ? 0.14 : 0)
    groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.1
  })

  return (
    <group
      ref={groupRef}
      position={[lx, groundY, lz]}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
    >
      <LandmarkGeometry type={concept.landmark} color={concept.color} active={isActive} hovered={hovered} />

      {/* Hover ring */}
      {(hovered || isActive) && (
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.25, 32]} />
          <meshBasicMaterial color={concept.color} transparent opacity={isActive ? 0.6 : 0.35} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Label */}
      <Text
        position={[0, 2.6, 0]}
        fontSize={0.22}
        color={hovered || isActive ? concept.color : '#6a5a40'}
        anchorX="center"
        anchorY="middle"
        maxWidth={3}
      >
        {`${String(concept.id).padStart(2,'0')} ${concept.title}`}
      </Text>
    </group>
  )
}
