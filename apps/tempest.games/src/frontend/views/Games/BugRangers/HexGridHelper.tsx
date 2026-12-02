import { type Children, onCleanup } from "@atom.io/spa"
import {
	BufferGeometry,
	LineBasicMaterial,
	LineSegments,
} from "@atom.io/spa/three"
import * as THREE from "three"

/**
 * HexGridHelper
 *
 * Renders a flat-top hexagonal grid similar to three.js's GridHelper, lying on the XZ plane at y=0.
 *
 * Props
 * - size: half-extent of the grid (units). Grid spans roughly [-size, +size] on X and Z.
 * - radius: hexagon circumradius (distance from center to a vertex).
 * - color: line color.
 * - opacity: line opacity (0..1). Set < 1 to get a subtle grid.
 * - y: height at which to place the grid (default 0).
 * - dashed: if true, uses LineDashedMaterial. (Dash scale is auto-computed.)
 *
 * Notes
 * - This creates a single merged BufferGeometry of all hex outlines for good performance.
 * - For very large sizes with tiny radii, the segment count can explode; tweak `radius`/`size` accordingly.
 */
export function HexGridHelper({
	size = 10,
	radius = 1,
	color = `#808080`,
	opacity = 0.75,
	y = 0,
	dashed = false,
}: {
	size?: number
	radius?: number
	color?: THREE.ColorRepresentation
	opacity?: number
	y?: number
	dashed?: boolean
}): Children {
	const dashedMaterial = dashed
		? new THREE.LineDashedMaterial({
				color,
				transparent: opacity < 1,
				opacity,
				dashSize: radius * 0.6,
				gapSize: radius * 0.6,
			})
		: undefined
	if (dashedMaterial) {
		onCleanup(() => {
			dashedMaterial.dispose()
		})
	}

	return (
		<LineSegments
			args={[undefined, dashedMaterial]}
			position={[0, y + 0.0001, 0]}
			ref={(lines) => {
				if (!lines) return
				lines.geometry.setAttribute(`position`, gridPositions(size, radius))
				lines.geometry.computeBoundingSphere()
				if (dashed) lines.computeLineDistances()
			}}
		>
			<BufferGeometry />
			{dashed ? null : (
				<LineBasicMaterial
					color={color}
					transparent={opacity < 1}
					opacity={opacity}
				/>
			)}
		</LineSegments>
	)
}

function gridPositions(
	size: number,
	radius: number,
): THREE.Float32BufferAttribute {
	const corners = Array.from({ length: 6 }, (_, i) => {
		const angle = (i * 60 * Math.PI) / 180
		return [radius * Math.cos(angle), radius * Math.sin(angle)] as const
	})
	const maxQ = Math.ceil((size * 2) / (1.5 * radius))
	const maxR = Math.ceil((size * 2) / (Math.sqrt(3) * radius))
	const positions: number[] = []
	for (let q = -maxQ; q <= maxQ; q++) {
		for (let r = -maxR; r <= maxR; r++) {
			const x = radius * (1.5 * q)
			const z = radius * (Math.sqrt(3) * (r + q / 2))
			if (Math.abs(x) > size + radius || Math.abs(z) > size + radius) continue
			for (let i = 0; i < corners.length; i++) {
				const a = corners[i]
				const b = corners[(i + 1) % corners.length]
				positions.push(x + a[0], 0, z + a[1], x + b[0], 0, z + b[1])
			}
		}
	}
	return new THREE.Float32BufferAttribute(positions, 3)
}
