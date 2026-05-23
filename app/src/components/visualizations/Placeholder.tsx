'use client'

import { Canvas } from '@react-three/fiber'
import { Stars, Text } from '@react-three/drei'

export default function Placeholder() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <color attach="background" args={['#040510']} />
      <Stars radius={60} depth={30} count={2000} factor={3} saturation={0} fade />
      <ambientLight intensity={0.4} />
      <Text position={[0,  0.35, 0]} fontSize={0.35} color="#4488ff" anchorX="center">
        VISUALIZATION INCOMING
      </Text>
      <Text position={[0, -0.35, 0]} fontSize={0.2} color="#223344" anchorX="center">
        Field Observer compiling 3D transmission data…
      </Text>
    </Canvas>
  )
}
