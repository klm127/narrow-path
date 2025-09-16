import { useEffect, useRef } from "react"
import { TPopupProps } from "./floater.types"

export function FloaterDefaultPopup(props: TPopupProps) {
	const divRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!divRef.current || !props.target) return
		const myBB = divRef.current.getBoundingClientRect()

		if (props.placement === "bottom") {
			const top = props.target.y + props.target.height + 10
			const middle = props.target.x + props.target.width / 2 - myBB.width / 2
			divRef.current.style.top = `${top}px`
			divRef.current.style.left = `${middle}px`
		}
	}, [props.target, props.placement])

	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				top: 0,
				border: "1px dotted black",
				minWidth: "200px",
				maxWidth: "200px",
				minHeight: "200px",
				maxHeight: "400px",
				pointerEvents: "auto",
			}}
			ref={divRef}
		>
			{props.children}
		</div>
	)
}
