import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import { ViewerSettings, ModelMaterial } from '../types';

interface ModelProps {
  url: string;
  settings: ViewerSettings;
  presetScale: number;
  presetPosition: [number, number, number];
  presetRotation: [number, number, number];
  materialColors: { [materialName: string]: string };
  onMeshClick?: (meshName: string, materialName: string, point: THREE.Vector3) => void;
  onMaterialsLoaded?: (materials: ModelMaterial[]) => void;
}

export default function Model({
  url,
  settings,
  presetScale,
  presetPosition,
  presetRotation,
  materialColors,
  onMeshClick,
  onMaterialsLoaded
}: ModelProps) {
  // Load model using useGLTF. React Suspense handles the loading state.
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredMeshName, setHoveredMeshName] = useState<string | null>(null);

  // Clone scene so that material/color modifications do not pollute the global loader cache
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    
    // Enable shadows on all child meshes
    clone.traverse((child) => {
      if ((child as any).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    
    return clone;
  }, [scene]);

  // Extract materials and notify the parent when the model changes
  useEffect(() => {
    const loadedMaterials: { [name: string]: ModelMaterial } = {};
    
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;
        
        if (material && material.name) {
          const name = material.name || 'Unnamed Material';
          const colorHex = '#' + (material.color ? material.color.getHexString() : 'ffffff');
          
          if (!loadedMaterials[name]) {
            loadedMaterials[name] = {
              name,
              color: colorHex,
              originalColor: colorHex,
              roughness: material.roughness !== undefined ? material.roughness : 0.5,
              metalness: material.metalness !== undefined ? material.metalness : 0.5,
              opacity: material.opacity !== undefined ? material.opacity : 1.0,
              wireframe: material.wireframe || false
            };
          }
        }
      }
    });

    if (onMaterialsLoaded) {
      onMaterialsLoaded(Object.values(loadedMaterials));
    }
  }, [clonedScene, onMaterialsLoaded]);

  // Apply real-time material settings and overrides
  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;
        
        if (material && material.name) {
          // Check if wireframe is active globally or material-specific
          material.wireframe = settings.wireframe;
          
          // Apply customized colors
          const customColor = materialColors[material.name];
          if (customColor) {
            material.color.set(customColor);
          } else if (settings.materialColorOverride) {
            material.color.set(settings.materialColorOverride);
          } else {
            // Restore original colors if no custom override
            clonedScene.traverse((originalChild) => {
              if ((originalChild as THREE.Mesh).isMesh && originalChild.name === mesh.name) {
                const origMesh = originalChild as THREE.Mesh;
                const origMat = origMesh.material as THREE.MeshStandardMaterial;
                if (origMat && origMat.name === material.name) {
                  // Re-evaluate original colors from the original scene if cached
                  const rootSceneMat = scene.getObjectByName(mesh.name) as THREE.Mesh;
                  if (rootSceneMat && rootSceneMat.material) {
                    const rMat = (Array.isArray(rootSceneMat.material) ? rootSceneMat.material[0] : rootSceneMat.material) as THREE.MeshStandardMaterial;
                    if (rMat && rMat.color) {
                      material.color.copy(rMat.color);
                    }
                  }
                }
              }
            });
          }
        }
      }
    });
  }, [clonedScene, materialColors, settings.wireframe, settings.materialColorOverride, scene]);

  // Auto-rotation handler
  useFrame((_state, delta) => {
    if (groupRef.current) {
      if (settings.autoRotate) {
        groupRef.current.rotation.y += settings.rotationSpeed * delta;
      }
    }
  });

  // Reset rotation when autoRotate turns off
  useEffect(() => {
    if (!settings.autoRotate && groupRef.current) {
      groupRef.current.rotation.set(
        presetRotation[0],
        presetRotation[1],
        presetRotation[2]
      );
    }
  }, [settings.autoRotate, presetRotation]);

  // Click on mesh handler
  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    
    // Find clicked mesh name and material
    const clickedMesh = e.object as THREE.Mesh;
    const meshName = clickedMesh.name || 'Unnamed Mesh';
    const materialName = (clickedMesh.material as THREE.Material)?.name || 'Default';
    
    // Call onMeshClick callback with coordinate point
    if (onMeshClick) {
      onMeshClick(meshName, materialName, e.point);
    }

    // Add a simple scaling pop animation on click
    if (groupRef.current) {
      const originalScale = presetScale * settings.scaleMultiplier;
      const popScale = originalScale * 1.05;
      
      // Fast scale up, then back down
      groupRef.current.scale.setScalar(popScale);
      setTimeout(() => {
        if (groupRef.current) {
          groupRef.current.scale.setScalar(originalScale);
        }
      }, 150);
    }
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    if (e.object?.name) {
      setHoveredMeshName(e.object.name);
    }
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    setHoveredMeshName(null);
  };

  const currentScale = presetScale * settings.scaleMultiplier;

  return (
    <group
      ref={groupRef}
      scale={currentScale}
      position={presetPosition}
      rotation={presetRotation}
    >
      <Center>
        <primitive
          object={clonedScene}
          onPointerDown={handlePointerDown}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        />
      </Center>
    </group>
  );
}
