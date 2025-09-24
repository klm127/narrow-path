import { useContext, useEffect, useState } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { OverlayContext, TOverlayDrawingFunction } from "./overlay.context"

type TProps = {
	/** Default 0 */
	padding?: number
}

/** Draws holes and attaches handlers for each target. Must have access to a ScreenTargetsContext. */
export function OverlaySpotlights(props: TProps) {
	const targets = useContext(ScreenTargetsContext)
	const overlay = useContext(OverlayContext)

	const { padding = 0 } = props
	const half_pad = padding / 2

	/** clear rects for the overlay holes */
	useEffect(() => {
		if (!targets) return

		const draw: TOverlayDrawingFunction = (ctx) => {
			for (let b of targets.boxes) {
				ctx.clearRect(
					b.x - half_pad,
					b.y - half_pad,
					b.width + padding,
					b.height + padding
				)
			}
		}

		overlay.addDrawingFunction(draw)
		return () => {
			overlay.removeDrawingFunction(draw)
		}
	}, [targets.boxes, overlay.addDrawingFunction, overlay.removeDrawingFunction])

	return null
}
