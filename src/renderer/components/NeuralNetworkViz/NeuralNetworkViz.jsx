import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function NeuralNode({ position, color = '#6366f1', size = 0.3 }) {
  return (
    <Sphere position={position} args={[size]}>
      <meshBasicMaterial color={color} />
    </Sphere>
  );
}

function NeuralConnection({ start, end, animated = false }) {
  const lineRef = useRef();
  
  useFrame((state) => {
    if (animated && lineRef.current) {
      const material = lineRef.current.material;
      material.opacity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  const points = [start, end];
  
  return (
    <Line
      ref={lineRef}
      points={points}
      color="#6366f1"
      transparent
      opacity={0.4}
      lineWidth={1}
    />
  );
}

function NeuralNetwork() {
  const layers = [
    [/* Input layer nodes */ 
      [-4, 2, 0], [-4, 0, 0], [-4, -2, 0]
    ],
    [/* Hidden layer 1 nodes */
      [-2, 3, 0], [-2, 1, 0], [-2, -1, 0], [-2, -3, 0]
    ],
    [/* Hidden layer 2 nodes */
      [0, 2, 0], [0, 0, 0], [0, -2, 0]
    ],
    [/* Output layer nodes */
      [2, 1, 0], [2, -1, 0]
    ]
  ];

  return (
    <group>
      {/* Render nodes */}
      {layers.flat().map((position, index) => (
        <NeuralNode key={`node-${index}`} position={position} />
      ))}
      
      {/* Render connections */}
      {layers.slice(0, -1).map((layer, layerIndex) =>
        layer.map((startNode, nodeIndex) =>
          layers[layerIndex + 1].map((endNode, endIndex) => (
            <NeuralConnection
              key={`conn-${layerIndex}-${nodeIndex}-${endIndex}`}
              start={startNode}
              end={endNode}
              animated={Math.random() > 0.7}
            />
          ))
        )
      )}
    </group>
  );
}

export default function NeuralNetworkViz({ className }) {
  return (
    <div className={`neural-network-viz ${className}`}>
      <Canvas camera={{ position: [0, 0, 10] }}>
        <color attach="background" args={['transparent']} />
        <NeuralNetwork />
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
}
