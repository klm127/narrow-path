import { useContext, useEffect } from "react"
import { ScreenTargetsContext } from "./screenTarget.context"
import { WarningContext } from "../contexts/warning.context"

type ScrollWatchProps = {
	/** sets scroll listeners on multiple elements with querySelectorAll. Default false. */
	watchAll?: boolean
	/**
	 * Targets
	 */
	children: string
}

export function ScrollWatch(props: ScrollWatchProps) {
	const ctx = useContext(ScreenTargetsContext)

	const { warn } = useContext(WarningContext)

	useEffect(() => {
		if (props.watchAll) {
			const els = Array.from(
				document.querySelectorAll<HTMLElement>(props.children)
			)
			if (els.length === 0) {
				warn("ScrollWatch: No elements found for query", props.children)
				return
			}
			const listen = () => ctx.update("scroll")
			for (let e of els) {
				e.addEventListener("scroll", listen)
			}
			return () => {
				for (let e of els) {
					e.removeEventListener("scroll", listen)
				}
			}
		} else {
			const el = document.querySelector<HTMLElement>(props.children)
			if (!el) {
				warn("ScrollWatch: No element found for query", props.children)
				return
			}
			const listen = () => ctx.update("scroll")
			el.addEventListener("scroll", listen)
			return () => {
				el.removeEventListener("scroll", listen)
			}
		}
	}, [ctx.update, props.watchAll, props.children])
	return null
}
