import {
	VirtualElement,
	createPopper,
	Instance as PopperInstance,
	popper,
} from "@popperjs/core"
import {
	useRef,
	useState,
	useEffect,
	useContext,
	PropsWithChildren,
	Ref,
	RefObject,
} from "react"
import { PopperContext } from "./popper.context"
import { useZIndex } from "../contexts/z-index.contex"
import { TTargetBox } from "../Target"

/**
 * wraps @popperjs/core to position children relative to a target box.
 *
 * If no target is set, returns null.
 */
export function PopperPlacer(
	props: {
		ref: RefObject<HTMLDivElement | null>
	} & PropsWithChildren
) {
	const ctx = useContext(PopperContext)

	if (!ctx) {
		throw new Error("PopperPlacer must be used within a PopperContext.Provider")
	}

	const last_target = useRef(ctx.target)
	const popperRef = useRef<PopperInstance | null>(null)
	const placementRef = useRef(ctx.placement)

	useEffect(() => {
		if (!ctx.target || !props.ref.current) {
			if (popperRef.current) {
				popperRef.current.destroy()
			}
			return
		}
		if (
			compareTargs(last_target.current, ctx.target) &&
			popperRef.current &&
			ctx.placement === placementRef.current
		) {
			return
		}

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

		if (popperRef.current) {
			popperRef.current.destroy()
		}
		popperRef.current = createPopper(virtual_targ, props.ref.current, {
			placement: ctx.placement,
			modifiers: [
				{ name: "eventListeners", enabled: false },
				{
					name: "offset",
					options: { offset: ctx.offset },
				},
			],
		})
		last_target.current = ctx.target
		placementRef.current = ctx.placement
	}, [ctx.target, ctx.placement])

	return ctx.target ? <div ref={props.ref}>{props.children}</div> : null
}

function compareTargs(t?: TTargetBox, u?: TTargetBox) {
	if (!t || !u) return false
	if (t.x !== u.x) return false
	if (t.y !== u.y) return false
	if (t.width !== u.width) return false
	if (t.height !== u.height) return false
	return true
}
