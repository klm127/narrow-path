import {
	Placement,
	VirtualElement,
	createPopper,
	Instance as PopperInstance,
} from "@popperjs/core"
import { PropsWithChildren, useEffect, useRef, useState } from "react"
import { TTargetBox } from "@/lib/components/Target"

type TPopperWrapProps = {
	placement: Placement
	target: TTargetBox | null
} & PropsWithChildren

export function PopperWrap(props: TPopperWrapProps) {
	const popupRef = useRef<HTMLDivElement>(null)

	const [popper, setPopper] = useState<PopperInstance | null>(null)

	useEffect(() => {
		if (popper) {
			popper.destroy()
		}
		if (props.target && popupRef.current) {
			const targ = props.target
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
	}, [props.target, setPopper])

	useEffect(() => {
		if (popper) {
			popper.setOptions((options) => {
				return {
					...options,
					placement: props.placement,
					modifiers: [{ name: "eventListeners", enabled: false }],
				}
			})
			popper.update()
		}
	}, [popper, props.placement])

	return props.target ? <div ref={popupRef}>{props.children}</div> : null
}
