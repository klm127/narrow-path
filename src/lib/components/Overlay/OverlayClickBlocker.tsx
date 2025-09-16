import { useContext, useEffect, useRef, useState } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import {
	OverlayContext,
	TOverlayDrawingFunction,
	TOverlayMouseFunction,
} from "./overlay.context"
import { useZIndex } from "../contexts/z-index.contex"
import { createPortal } from "react-dom"

/** Blocks clicks outside the spotlight areas by recursively placing divs.*/

type TOverlayClickBlockerProps = {
	/** Default false. If set, than even the spotlight areas can't be clicked on the overlay. */
	disallowSpotlightClicks?: boolean
}

export function OverlayClickBlocker(props: TOverlayClickBlockerProps) {
	const targets = useContext(ScreenTargetsContext)

	const [clickBlockRegions, setClickBlockRegion] = useState<Box[]>([])

	useEffect(() => {
		if (props.disallowSpotlightClicks) return
		let activeRegions: Box[] = [
			{ x: 0, y: 0, width: window.innerWidth, height: window.innerHeight },
		]
		for (let b of targets.boxes) {
			const newRegions: Box[] = []
			for (let region of activeRegions) {
				newRegions.push(...subtractRect(region, b))
			}
			activeRegions = newRegions
		}
		setClickBlockRegion(activeRegions)
	}, [targets.boxes, props.disallowSpotlightClicks])

	const z = useZIndex()

	// useEffect(() => {
	// 	if (props.disallowSpotlightClicks) return

	// 	const els: HTMLDivElement[] = []

	// 	for (let r of clickBlockRegions) {
	// 		const el = document.createElement("div")
	// 		els.push(el)
	// 		el.style = `position:fixed; left:${r.x}px; top:${r.y}px; width:${r.width}px; height:${r.height}px; background:transparent; pointer-events:auto; z-index: ${z.zIndex}; user-select:none;`
	// 		document.body.appendChild(el)
	// 	}

	// 	return () => {
	// 		for (let el of els) {
	// 			el.remove()
	// 		}
	// 	}
	// }, [clickBlockRegions, props.disallowSpotlightClicks, z.zIndex])

	const content = () => {
		return props.disallowSpotlightClicks ? (
			<div
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					width: "100vw",
					height: "100vh",
					pointerEvents: "auto",
					zIndex: z.zIndex - 1,
					background: "transparent",
					userSelect: "none",
				}}
			></div>
		) : (
			<>
				{clickBlockRegions.map((r, i) => {
					return (
						<div
							key={i}
							style={{
								position: "fixed",
								left: r.x,
								top: r.y,
								width: r.width,
								height: r.height,
								background: "transparent",
								pointerEvents: "auto",
								zIndex: z.zIndex - 1,
								userSelect: "none",
							}}
						></div>
					)
				})}
			</>
		)
	}

	return createPortal(content(), document.body)
}

type Box = { x: number; y: number; width: number; height: number }

function subtractRect(region: Box, cutout: Box): Box[] {
	const rx1 = region.x,
		ry1 = region.y,
		rx2 = region.x + region.width,
		ry2 = region.y + region.height
	const cx1 = cutout.x,
		cy1 = cutout.y,
		cx2 = cutout.x + cutout.width,
		cy2 = cutout.y + cutout.height

	// No overlap
	if (rx2 <= cx1 || rx1 >= cx2 || ry2 <= cy1 || ry1 >= cy2) return [region]

	const result: Box[] = []

	// Top
	if (ry1 < cy1)
		result.push({ x: rx1, y: ry1, width: region.width, height: cy1 - ry1 })
	// Bottom
	if (ry2 > cy2)
		result.push({ x: rx1, y: cy2, width: region.width, height: ry2 - cy2 })
	// Left
	if (rx1 < cx1)
		result.push({
			x: rx1,
			y: Math.max(ry1, cy1),
			width: cx1 - rx1,
			height: Math.min(ry2, cy2) - Math.max(ry1, cy1),
		})
	// Right
	if (rx2 > cx2)
		result.push({
			x: cx2,
			y: Math.max(ry1, cy1),
			width: rx2 - cx2,
			height: Math.min(ry2, cy2) - Math.max(ry1, cy1),
		})

	return result.filter((r) => r.width > 0 && r.height > 0)
}
