'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

// Central town square / market hub
export default function MarketHub() {
  const flagRef  = useRef<THREE.Mesh>(null)
  const clockRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (flagRef.current) flagRef.current.rotation.y = Math.sin(t * 1.2) * 0.22
    if (clockRef.current) clockRef.current.rotation.z = -t * 0.15
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Cobblestone plaza base */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.5, 32]} />
        <meshStandardMaterial color="#8a8070" roughness={0.95} />
      </mesh>

      {/* Central stone pillar */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 1.4, 12]} />
        <meshStandardMaterial color="#a09078" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Pillar cap */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#d4891f" emissive="#b06010" emissiveIntensity={0.5} roughness={0.4} metalness={0.6} />
      </mesh>
      <pointLight position={[0, 1.5, 0]} intensity={2} color="#e8a030" distance={8} />

      {/* Flag pole */}
      <mesh position={[0.6, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 1.8, 6]} />
        <meshStandardMaterial color="#7a6040" roughness={0.8} />
      </mesh>
      {/* Flag */}
      <mesh ref={flagRef} position={[1.0, 2.15, 0]}>
        <planeGeometry args={[0.7, 0.42]} />
        <meshStandardMaterial color="#c0392b" side={THREE.DoubleSide} />
      </mesh>

      {/* Benches around plaza */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180
        return (
          <mesh key={deg} position={[Math.sin(rad) * 1.8, 0.18, Math.cos(rad) * 1.8]}
            rotation={[0, rad, 0]} castShadow>
            <boxGeometry args={[0.9, 0.12, 0.3]} />
            <meshStandardMaterial color="#7a5a30" roughness={0.9} />
          </mesh>
        )
      })}

      {/* Label */}
      <Text
        position={[0, 2.85, 0]}
        fontSize={0.28}
        color="#d4891f"
        anchorX="center"
        anchorY="middle"
      >
        TOWN MARKET
      </Text>
      <Text
        position={[0, 2.48, 0]}
        fontSize={0.16}
        color="#6a5030"
        anchorX="center"
        anchorY="middle"
      >
        click a landmark to explore
      </Text>
    </group>
  )
}
