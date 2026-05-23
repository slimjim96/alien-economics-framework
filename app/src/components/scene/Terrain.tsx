'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function hillHeight(x: number, z: number): number {
  return (
    Math.sin(x * 0.35 + 1.2) * 1.1 +
    Math.sin(z * 0.28 + 0.5) * 0.9 +
    Math.sin(x * 0.7 + z * 0.5) * 0.55 +
    Math.sin(x * 0.15 - z * 0.22 + 2) * 1.4 -
    0.3
  )
}

export default function Terrain() {
  const meshRef = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    const segments = 80
    const size     = 36
    const geo      = new THREE.PlaneGeometry(size, size, segments, segments)
    geo.rotateX(-Math.PI / 2)

    const pos = geo.attributes.position.array as Float32Array
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i]
      const z = pos[i + 2]
      pos[i + 1] = hillHeight(x, z)
    }
    geo.computeVertexNormals()

    // Vertex colors based on height
    const colors = new Float32Array(pos.length)
    for (let i = 0; i < pos.length; i += 3) {
      const h = pos[i + 1]
      let r, g, b
      if (h > 2.5) {
        // Rocky mountain peak — gray/white
        const t = Math.min((h - 2.5) / 1.5, 1)
        r = 0.55 + t * 0.35
        g = 0.52 + t * 0.35
        b = 0.50 + t * 0.38
      } else if (h > 1.2) {
        // Mountain slope — rocky brown/gray
        r = 0.45 + (h - 1.2) * 0.07
        g = 0.38 + (h - 1.2) * 0.06
        b = 0.30
      } else if (h > 0.15) {
        // Grassland — warm green
        r = 0.24
        g = 0.46 + Math.random() * 0.08
        b = 0.18
      } else if (h > -0.3) {
        // Sandy river bank / lowland
        r = 0.62
        g = 0.54
        b = 0.34
      } else {
        // Valley floor — dark earth
        r = 0.28
        g = 0.20
        b = 0.12
      }
      colors[i]     = r
      colors[i + 1] = g
      colors[i + 2] = b
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.9} metalness={0.0} />
    </mesh>
  )
}

export { hillHeight }
