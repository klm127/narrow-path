import { PropsWithChildren, useEffect, useRef } from "react"
import { createPortal } from "react-dom"

type PortalProps = {
	/** Set the zIndex of the portal. Default 1000. */
	zIndex?: number
} & PropsWithChildren

/**
 * Portal to document body with the given Z index.
 */
export default function Portal(props: PortalProps) {
	const { zIndex = 1000, children } = props

	const portalContent = (
		<div
			style={{
				position: "fixed",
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

	return createPortal(portalContent, document.body)
}
