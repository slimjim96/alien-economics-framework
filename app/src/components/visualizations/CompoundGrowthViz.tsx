'use client'

import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Line, Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const YEARS   = 30
const SCALE_X = 9.5 / YEARS   // 30 years across 9.5 units

const CURVES = [
  { rate: -0.02, color: '#2a3a4a', label: 'Cash (−Inflation)',  lw: 1 },
  { rate:  0.04, color: '#3355aa', label: '4%  Savings',        lw: 1.5 },
  { rate:  0.07, color: '#33aa66', label: '7%  Index Fund',     lw: 2 },
  { rate:  0.10, color: '#aaaa33', label: '10% Active',         lw: 2 },
  { rate:  0.15, color: '#ff8833', label: '15% Alt Assets',     lw: 2.5 },
  { rate:  0.20, color: '#ff3333', label: '20% Exceptional',    lw: 2.5 },
]

function GrowthLine({ rate, color, label, lw }: (typeof CURVES)[0]) {
  const points = useMemo(() => {
    return Array.from({ length: YEARS + 1 }, (_, i) => {
      const v = Math.pow(1 + rate, i)
      return new THREE.Vector3(
        i * SCALE_X - 4.75,
        Math.log(Math.max(v, 0.01)) * 2.2,
        0,
      )
    })
  }, [rate])

  const end = points[points.length - 1]
  const finalX = Math.pow(1 + rate, YEARS).toFixed(1)

  return (
    <group>
      <Line points={points} color={color} lineWidth={lw} />
      <Text
        position={[end.x + 0.25, end.y, 0]}
        fontSize={0.19}
        color={color}
        anchorX="left"
        anchorY="middle"
      >
        {`${label}  (${finalX}×)`}
      </Text>
    </group>
  )
}

function Axes() {
  const xPts = [new THREE.Vector3(-4.75, 0, 0), new THREE.Vector3(5.2, 0, 0)]
  const yPts = [new THREE.Vector3(-4.75, -0.5, 0), new THREE.Vector3(-4.75, 8.5, 0)]
  const col  = '#2a3a4a'

  return (
    <group>
      <Line points={xPts} color={col} lineWidth={1} />
      <Line points={yPts} color={col} lineWidth={1} />

      {[0, 5, 10, 15, 20, 25, 30].map((yr) => (
        <Text
          key={yr}
          position={[yr * SCALE_X - 4.75, -0.62, 0]}
          fontSize={0.19}
          color={col}
          anchorX="center"
        >
          {yr === 0 ? 'Yr 0' : `Yr ${yr}`}
        </Text>
      ))}

      <Text position={[0.2, -1.05, 0]}   fontSize={0.22} color={col} anchorX="center">
        TIME (Years) →
      </Text>
      <Text
        position={[-5.6, 4, 0]}
        fontSize={0.22}
        color={col}
        anchorX="center"
        rotation={[0, 0, Math.PI / 2]}
      >
        WEALTH (log scale)
      </Text>

      {/* 1× baseline label */}
      <Text position={[-5.3, 0, 0]} fontSize={0.18} color={col} anchorX="right" anchorY="middle">
        1×
      </Text>
    </group>
  )
}

function Scene() {
  return (
    <group>
      <ambientLight intensity={0.6} />
      <Axes />
      {CURVES.map((c) => (
        <GrowthLine key={c.rate} {...c} />
      ))}
    </group>
  )
}

export default function CompoundGrowthViz() {
  return (
    <Canvas camera={{ position: [0, 3.5, 14], fov: 52 }}>
      <color attach="background" args={['#020b06']} />
      <Scene />
      <OrbitControls enablePan={false} />
    </Canvas>
  )
}
