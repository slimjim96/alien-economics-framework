'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls, Line } from '@react-three/drei'
import * as THREE from 'three'

function Fulcrum() {
  return (
    <mesh position={[0, -1.6, 0]}>
      <coneGeometry args={[0.45, 0.9, 4]} />
      <meshStandardMaterial color="#445566" metalness={0.7} roughness={0.3} />
    </mesh>
  )
}

function LeverArm() {
  const armRef   = useRef<THREE.Group>(null)
  const timeRef  = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    if (armRef.current) armRef.current.rotation.z = Math.sin(timeRef.current * 0.6) * 0.22
  })

  return (
    <group ref={armRef} position={[0, -1.15, 0]}>
      {/* Lever beam */}
      <mesh>
        <boxGeometry args={[11, 0.12, 0.55]} />
        <meshStandardMaterial color="#667788" metalness={0.85} roughness={0.15} />
      </mesh>

      {/* ── LEFT: Your equity ── */}
      <group position={[-4.2, 0.85, 0]}>
        <mesh>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial color="#3355ff" emissive="#2233bb" emissiveIntensity={0.7} />
        </mesh>
        <Text position={[0,  1.3, 0]} fontSize={0.3}  color="#4466ff" anchorX="center"> YOUR EQUITY </Text>
        <Text position={[0, -1.3, 0]} fontSize={0.23} color="#667788" anchorX="center"> $100,000 </Text>
      </group>

      {/* ── RIGHT: Controlled asset ── */}
      <group position={[3.2, 1.6, 0]}>
        <mesh>
          <boxGeometry args={[3.2, 3.2, 3.2]} />
          <meshStandardMaterial color="#33ff88" emissive="#22aa55" emissiveIntensity={0.4} />
        </mesh>
        <Text position={[0,  2.2, 0]} fontSize={0.3}  color="#44ff88" anchorX="center"> CONTROLLED ASSET </Text>
        <Text position={[0, -2.2, 0]} fontSize={0.23} color="#667788" anchorX="center"> $500,000 </Text>
      </group>
    </group>
  )
}

function Labels() {
  return (
    <group>
      <Text position={[0, 4.2, 0]} fontSize={0.45} color="#ff4466" anchorX="center">
        5 : 1  LEVERAGE
      </Text>
      <Text position={[0, 3.5, 0]} fontSize={0.22} color="#554455" anchorX="center">
        10% asset gain = 50% equity return   |   10% asset loss = 50% equity loss
      </Text>
      <Text position={[-4.2, -3.8, 0]} fontSize={0.22} color="#3355ff" anchorX="center">
        Capital deployed
      </Text>
      <Text position={[ 3.2, -3.8, 0]} fontSize={0.22} color="#33ff88" anchorX="center">
        Value controlled
      </Text>

      {/* Arrows */}
      <Line
        points={[new THREE.Vector3(-4.2, -3.5, 0), new THREE.Vector3(-4.2, -2.4, 0)]}
        color="#3355ff"
        lineWidth={1}
      />
      <Line
        points={[new THREE.Vector3( 3.2, -3.5, 0), new THREE.Vector3( 3.2, -2.4, 0)]}
        color="#33ff88"
        lineWidth={1}
      />

      {/* Floor line */}
      <mesh position={[0, -2.2, 0]}>
        <boxGeometry args={[13, 0.04, 0.5]} />
        <meshBasicMaterial color="#223344" />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <group>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 6, 8]} intensity={2}   color="#ff4466" />
      <pointLight position={[-5, 2, 4]} intensity={1.2} color="#3355ff" />
      <pointLight position={[ 5, 2, 4]} intensity={1.2} color="#33ff88" />
      <Fulcrum />
      <LeverArm />
      <Labels />
    </group>
  )
}

export default function LeverageFulcrum() {
  return (
    <Canvas camera={{ position: [0, 1.5, 14], fov: 52 }}>
      <color attach="background" args={['#06030a']} />
      <Scene />
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.3} />
    </Canvas>
  )
}
