import {
	PropsWithChildren,
	useCallback,
	useEffect,
	useMemo,
	useRef,
} from "react"
import { useOverlayProvider } from "./overlay.context"
import { OverlayContext } from "./overlay.context"
import { useZIndex } from "../contexts/z-index.contex"
import { createPortal } from "react-dom"

export function OverlayBase(props: PropsWithChildren) {
	const ctx_vals = useOverlayProvider()
	const z = useZIndex()

	const canvasRef = useRef<HTMLCanvasElement | null>(null)

	useEffect(() => {
		if (!canvasRef.current) return
		ctx_vals.setCtx2d(canvasRef.current.getContext("2d"))
	}, [canvasRef.current])

	const portalContent = (
		<OverlayContext.Provider value={ctx_vals}>
			<canvas
				width={window.innerWidth}
				height={window.innerHeight}
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					width: "100vw",
					height: "100vh",
					pointerEvents: "none",
					zIndex: z.zIndex,
				}}
				ref={canvasRef}
			></canvas>
			{props.children}
		</OverlayContext.Provider>
	)

	return createPortal(portalContent, document.body)
}
