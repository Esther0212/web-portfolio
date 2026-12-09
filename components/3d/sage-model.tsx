"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import * as THREE from "three";

type Props = {
  mouse: React.RefObject<{ x: number; y: number }>;
  onHoverChange?: (hovered: boolean) => void;
  onModelClick?: () => void;
};

export default function SageModel({
  mouse,
  onHoverChange,
  onModelClick,
}: Props) {
  const { scene } = useGLTF("/models/sage/scene.gltf");
  const idleGroup = useRef<THREE.Group>(null);

  const rig = useMemo(() => {
    const model = clone(scene);

    model.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z);

    if (maxDimension > 0) {
      const scale = 2.5 / maxDimension;

      model.scale.multiplyScalar(scale);
      model.position.addScaledVector(center, -scale);
    }

    const headObject = model.getObjectByName("Head_10");
    const neckObject = model.getObjectByName("Neck_8");

    const head = headObject instanceof THREE.Bone ? headObject : null;
    const neck = neckObject instanceof THREE.Bone ? neckObject : null;

    // Capture these before this clone has ever been animated.
    const restingHead = head?.quaternion.clone() ?? new THREE.Quaternion();
    const restingNeck = neck?.quaternion.clone() ?? new THREE.Quaternion();

    model.updateWorldMatrix(true, true);

    // Store the neutral position relative to the model,
    // so it follows the idle group's movement.
    const neutralHeadLocal = new THREE.Vector3();

    if (head) {
      head.getWorldPosition(neutralHeadLocal);
      model.worldToLocal(neutralHeadLocal);
    }

    return {
      model,
      head,
      neck,
      restingHead,
      restingNeck,
      neutralHeadLocal,
      projectedHead: new THREE.Vector3(),
      offset: new THREE.Quaternion(),
      target: new THREE.Quaternion(),
      euler: new THREE.Euler(),
    };
  }, [scene]);

  useFrame(({ camera, gl, clock }, delta) => {
    const group = idleGroup.current;

    if (group) {
      const t = clock.elapsedTime;

      group.rotation.y = Math.sin(t * 0.6) * 0.3;
      group.rotation.x = Math.sin(t * 0.46) * 0.06;
    }

    const { head, neck } = rig;

    if (!head || !neck) return;

    const rect = gl.domElement.getBoundingClientRect();

    const visible =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight &&
      rect.right > 0 &&
      rect.left < window.innerWidth;

    if (!visible) {
      head.quaternion.copy(rig.restingHead);
      neck.quaternion.copy(rig.restingNeck);
      return;
    }

    // Include the idle group's current transform.
    rig.model.updateWorldMatrix(true, false);

    rig.projectedHead.copy(rig.neutralHeadLocal);
    rig.model.localToWorld(rig.projectedHead);
    rig.projectedHead.project(camera);

    const headScreenX =
      rect.left + ((rig.projectedHead.x + 1) / 2) * rect.width;

    const headScreenY =
      rect.top + ((1 - rig.projectedHead.y) / 2) * rect.height;

    const x = THREE.MathUtils.clamp(
      (mouse.current.x - headScreenX) / 250,
      -1,
      1,
    );

    const y = THREE.MathUtils.clamp(
      (mouse.current.y - headScreenY) / 200,
      -1,
      1,
    );

    const yaw = x * 0.55;
    const pitch = y > 0 ? y * 0.55 : y * 0.2;
    const smooth = 1 - Math.exp(-5 * delta);

    const rotateBone = (
      bone: THREE.Bone,
      resting: THREE.Quaternion,
      influence: number,
    ) => {
      rig.euler.set(pitch * influence, yaw * influence, 0);
      rig.offset.setFromEuler(rig.euler);

      // Always derive the target from the saved resting pose.
      rig.target.copy(resting).multiply(rig.offset);
      bone.quaternion.slerp(rig.target, smooth);
    };

    rotateBone(head, rig.restingHead, 0.8);
    rotateBone(neck, rig.restingNeck, 0.2);
  });

  return (
    <group ref={idleGroup}>
      <primitive
        object={rig.model}
        dispose={null}
        onPointerOver={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHoverChange?.(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHoverChange?.(false);
          document.body.style.cursor = "";
        }}
        onClick={(event: ThreeEvent<MouseEvent>) => {
          event.stopPropagation();
          onModelClick?.();
        }}
      />
    </group>
  );
}

useGLTF.preload("/models/sage/scene.gltf");