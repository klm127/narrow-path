import { useEffect, useState } from "react"
import { useOverlayContext } from "./OverlayContext"

type OverlayScrollWatchProps = {
	target?: string | HTMLElement
}
export function OverlayScrollWatch(props: OverlayScrollWatchProps) {
	const ctx = useOverlayContext()

	const [scrollWatchEl, setScrollWatchEl] = useState<HTMLElement | null>(null)

	useEffect(() => {
		if (!props.target) {
			setScrollWatchEl(null)
			return
		}
		if (typeof props.target === "string") {
			const el = document.querySelector<HTMLElement>(props.target)
			if (!el) {
				console.warn(
					"OverlayScrollWatch: No element found for query",
					props.target
				)
				setScrollWatchEl(null)
			} else {
				setScrollWatchEl(el)
			}
			return
		} else {
			setScrollWatchEl(props.target)
		}
	}, [props.target])

	useEffect(() => {
		if (!scrollWatchEl) return
		const handleScroll = () => {
			ctx.updateScroll()
		}
		scrollWatchEl.addEventListener("scroll", handleScroll)
		return () => {
			scrollWatchEl.removeEventListener("scroll", handleScroll)
		}
	}, [ctx.updateScroll, scrollWatchEl])

	return null
}
