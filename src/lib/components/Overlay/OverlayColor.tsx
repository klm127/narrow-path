import { useContext, useEffect } from "react"
import { OverlayContext, TOverlayDrawingFunction } from "./overlay.context"

type TOverlayColorProps = {
	/** Standard color string. Default rgba(0,0,0,0.25) */
	children?: string
}

export function OverlayColor(props: TOverlayColorProps) {
	const ctx = useContext(OverlayContext)

	useEffect(() => {
		const color = props.children ? props.children : "rgba(0,0,0,0.25)"

		const draw: TOverlayDrawingFunction = (ctx) => {
			ctx.fillStyle = color

			ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
		}
		ctx.addDrawingFunction(draw)
		return () => {
			ctx.removeDrawingFunction(draw)
		}
	}, [ctx.addDrawingFunction, ctx.removeDrawingFunction, props.children])

	return null
}
