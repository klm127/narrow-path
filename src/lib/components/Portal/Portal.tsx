import { PropsWithChildren, useEffect, useRef } from "react"

type PortalProps = {
	/** Set the zIndex of the portal. Default 1000. */
	zIndex?: number
} & PropsWithChildren

export default function Portal(props: PortalProps) {
	const divRef = useRef<HTMLDivElement | null>(null)
	const { zIndex = 1000, children } = props

	useEffect(() => {
		if (divRef.current) {
			if (divRef.current.parentElement !== document.body) {
				document.body.appendChild(divRef.current)
			}
		}
	}, [divRef.current])

	return (
		<div
			ref={divRef}
			style={{
				position: "absolute",
				top: 0,
				left: 0,
				width: "100vw",
				height: "100vh",
				zIndex: zIndex,
				pointerEvents: "none",
			}}
		>
			{children}
		</div>
	)
}
