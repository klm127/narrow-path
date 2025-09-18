import {
	VirtualElement,
	createPopper,
	Instance as PopperInstance,
} from "@popperjs/core"
import {
	useRef,
	useState,
	useEffect,
	useContext,
	PropsWithChildren,
} from "react"
import { PopperContext } from "./popper.context"
import { useZIndex } from "../contexts/z-index.contex"

/**
 * wraps @popperjs/core to position children relative to a target box.
 *
 * If no target is set, returns null.
 */
export function PopperPlacer(props: PropsWithChildren) {
	const popupRef = useRef<HTMLDivElement>(null)

	const ctx = useContext(PopperContext)

	if (!ctx) {
		throw new Error("PopperPlacer must be used within a PopperContext.Provider")
	}

	const [popper, setPopper] = useState<PopperInstance | null>(null)

	useEffect(() => {
		if (popper) {
			popper.destroy()
		}
		if (ctx.target && popupRef.current) {
			const targ = ctx.target
			const virtual_targ: VirtualElement = {
				getBoundingClientRect: () => {
					return {
						width: targ.width,
						height: targ.height,
						top: targ.y,
						bottom: targ.y + targ.height,
						left: targ.x,
						right: targ.x + targ.width,
						x: targ.x,
						y: targ.y,
						toJSON: () => {
							return {}
						},
					}
				},
			}
			setPopper(() => {
				const popper = createPopper(virtual_targ, popupRef.current!)
				popper.update()
				return popper
			})
		}
		return () => {
			if (popper) {
				popper.destroy()
			}
		}
	}, [ctx.target, setPopper])

	useEffect(() => {
		if (popper) {
			popper.setOptions((options) => {
				return {
					...options,
					placement: ctx.placement,
					modifiers: [{ name: "eventListeners", enabled: false }],
				}
			})
			popper.update()
		}
	}, [popper, ctx.placement])

	return ctx.target ? <div ref={popupRef}>{props.children}</div> : null
}
