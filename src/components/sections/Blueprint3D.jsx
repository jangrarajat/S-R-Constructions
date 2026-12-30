import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Plane, Environment, ContactShadows, Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { useRevealOnScroll } from '../../hooks/useGSAPReveal';
import SectionHeading from '../ui/SectionHeading';

// A single 3D House Model
function HouseModel() {
  const group = useRef();
  
  // Slow rotation animation
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t / 4) * 0.1 + Math.PI / 4; // Slight breathing rotation around isometric angle
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      {/* Base Foundation (Concrete) */}
      <Box args={[10, 0.5, 10]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#A5A5A5" roughness={0.8} />
      </Box>

      {/* Main Floor (Wood Texture Feel) */}
      <Box args={[9.5, 0.2, 9.5]} position={[0, 0.35, 0]}>
        <meshStandardMaterial color="#D4B58E" roughness={0.6} />
      </Box>

      {/* Walls (Starry Night Color) */}
      <Box args={[9.5, 2, 0.2]} position={[0, 1.35, -4.65]}>
        <meshStandardMaterial color="#032A52" />
      </Box>
      <Box args={[0.2, 2, 9.5]} position={[-4.65, 1.35, 0]}>
        <meshStandardMaterial color="#032A52" />
      </Box>
      
      {/* Interior Partition Walls */}
      <Box args={[4, 2, 0.2]} position={[-2.75, 1.35, 0]}>
        <meshStandardMaterial color="#FFEBC6" />
      </Box>
      <Box args={[0.2, 2, 4]} position={[-0.75, 1.35, 2.25]}>
        <meshStandardMaterial color="#FFEBC6" />
      </Box>
      <Box args={[4, 2, 0.2]} position={[2.75, 1.35, 2]}>
        <meshStandardMaterial color="#FFEBC6" />
      </Box>

      {/* Swimming Pool Area */}
      <Box args={[4, 0.3, 3]} position={[2.75, 0.35, -2.5]}>
        <meshStandardMaterial color="#E0E0E0" />
      </Box>
      <Box args={[3.6, 0.1, 2.6]} position={[2.75, 0.45, -2.5]}>
        <meshStandardMaterial color="#2B7BDE" roughness={0.1} metalness={0.8} />
      </Box>

      {/* Furniture Blocks (Beds, Sofas, Tables) */}
      {/* Bed 1 */}
      <Box args={[1.8, 0.4, 1.8]} position={[-3.2, 0.65, -3.2]}>
        <meshStandardMaterial color="#FFEBC6" />
      </Box>
      {/* Bed 2 */}
      <Box args={[1.8, 0.4, 1.8]} position={[-3.2, 0.65, -1]}>
        <meshStandardMaterial color="#FFEBC6" />
      </Box>
      {/* Sofa / Living Area */}
      <Box args={[2.5, 0.6, 1]} position={[-2.75, 0.75, 3]}>
        <meshStandardMaterial color="#B1740F" />
      </Box>
      {/* Desk / Table */}
      <Box args={[1.5, 0.2, 1]} position={[2.75, 0.55, 3.5]}>
        <meshStandardMaterial color="#111111" />
      </Box>
      
      {/* Tiny Trees / Plants (Cylinders) */}
      {[[-4, 4], [4, 4], [-4, -4]].map((pos, i) => (
        <group key={i} position={[pos[0], 0.6, pos[1]]}>
          <Box args={[0.2, 1.2, 0.2]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#5c4033" />
          </Box>
          <Box args={[1, 1, 1]} position={[0, 0.8, 0]}>
            <meshStandardMaterial color="#2e8b57" />
          </Box>
        </group>
      ))}
    </group>
  );
}

export default function Blueprint3D() {
  const scope = useRevealOnScroll();

  return (
    <section ref={scope} className="bg-starry py-24 md:py-40 overflow-hidden">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-10">
        
        {/* Left Side: Text Content */}
        <div>
          <SectionHeading 
            eyebrow="3D Visualization" 
            title={<>See the vision<br />before it's built.</>} 
          />
          <p className="mt-6 max-w-lg text-base leading-relaxed text-concrete" data-reveal>
            We use advanced 3D isometric modeling and virtual reality to help you walk through your project before the first brick is laid. Understand spatial layouts, material palettes, and daylight exactly as they will be.
          </p>
          <div className="mt-10 flex items-center gap-4" data-reveal>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lemon/10 text-lemon">
              <span className="font-display font-bold">3D</span>
            </div>
            <div>
              <p className="font-display text-sm font-bold text-buttermilk uppercase tracking-wider">Interactive Design</p>
              <p className="text-sm text-concrete">Drag to rotate the model</p>
            </div>
          </div>
        </div>

        {/* Right Side: 3D Canvas */}
        <div 
          className="relative h-[400px] w-full md:h-[600px] cursor-grab active:cursor-grabbing rounded-2xl border border-buttermilk/10 bg-ink/50 overflow-hidden" 
          data-reveal
        >
          {/* Blueprint Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(#FFEBC6 1px, transparent 1px), linear-gradient(90deg, #FFEBC6 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }} />

          <Canvas camera={{ position: [12, 12, 12], fov: 40 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 10]} intensity={1.5} castShadow />
            
            <HouseModel />
            
            <ContactShadows position={[0, -1.24, 0]} opacity={0.5} scale={20} blur={2} far={4} />
            <Environment preset="city" />
            
            {/* Allows user to rotate the model using mouse/touch */}
            <OrbitControls 
              enableZoom={false} 
              enablePan={false} 
              minPolarAngle={Math.PI / 4} 
              maxPolarAngle={Math.PI / 3} 
            />
          </Canvas>
          
          {/* Label Overlay */}
          <div className="absolute bottom-4 right-4 bg-ink/80 backdrop-blur-md px-4 py-2 text-xs font-display uppercase tracking-widest text-buttermilk border border-buttermilk/10 pointer-events-none">
            Villa Monolith — 3D Concept
          </div>
        </div>

      </div>
    </section>
  );
}