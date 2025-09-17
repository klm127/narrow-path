import { useContext, useEffect, useState } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { OverlayContext, TOverlayDrawingFunction } from "./overlay.context"

/** Draws holes and attaches handlers for each target. Must have access to a ScreenTargetsContext. */
export function OverlaySpotlights() {
	const targets = useContext(ScreenTargetsContext)
	const overlay = useContext(OverlayContext)

	/** clear rects for the overlay holes */
	useEffect(() => {
		if (!targets) return

		const draw: TOverlayDrawingFunction = (ctx) => {
			for (let b of targets.boxes) {
				// console.log("target bbox", b)
				ctx.clearRect(b.x, b.y, b.width, b.height)
			}
		}

		overlay.addDrawingFunction(draw)
		return () => {
			overlay.removeDrawingFunction(draw)
		}
	}, [targets.boxes, overlay.addDrawingFunction, overlay.removeDrawingFunction])

	return null
}
