import { useEffect } from "react"
import { useOverlayContext } from "./OverlayContext"

type OverlayCutoutTargetProps = {
	query: string | HTMLElement
}

export function OverlayCutoutTarget(props: OverlayCutoutTargetProps) {
	const ctx = useOverlayContext()

	useEffect(() => {
		if (typeof props.query === "string") {
			const element = document.querySelector<HTMLElement>(props.query)
			if (!element) {
				console.warn(
					"OverlayCutoutTarget: No element found for query",
					props.query
				)
				return
			}
			ctx.setCutoutTarget(element)
		} else if (props.query instanceof HTMLElement) {
			ctx.setCutoutTarget(props.query)
		}
	}, [props.query])
	return null
}
