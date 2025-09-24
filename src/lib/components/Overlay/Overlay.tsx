import {
	PropsWithChildren,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react"
import { useOverlayProvider } from "./overlay.context"
import { OverlayContext } from "./overlay.context"
import { useZIndex } from "../contexts/z-index.contex"
import { createPortal } from "react-dom"

export function OverlayBase(props: PropsWithChildren) {
	const ctx_vals = useOverlayProvider()
	const z = useZIndex()

	const canvasRef = useRef<HTMLCanvasElement | null>(null)

	const [dimensions, setDimensions] = useState({
		width: window.innerWidth,
		height: window.innerHeight,
	})

	useEffect(() => {
		const updateDimensions = () => {
			setDimensions({
				width: window.visualViewport?.width || window.innerWidth,
				height: window.visualViewport?.height || window.innerHeight,
			})
		}

		window.addEventListener("resize", updateDimensions)
		if (window.visualViewport) {
			window.visualViewport.addEventListener("resize", updateDimensions)
		}
		return () => {
			window.removeEventListener("resize", updateDimensions)
			window.visualViewport?.removeEventListener("resize", updateDimensions)
		}
	}, [])

	useEffect(() => {
		if (!canvasRef.current) return
		const c2d = canvasRef.current.getContext("2d")!
		c2d.setTransform(1, 0, 0, 1, 0, 0)
		const dpr = window.devicePixelRatio || 1
		c2d.scale(dpr, dpr)
		ctx_vals.setCtx2d(c2d)
	}, [canvasRef.current, dimensions])

	const portalContent = (
		<OverlayContext.Provider value={ctx_vals}>
			<canvas
				width={dimensions.width * (window.devicePixelRatio || 1)}
				height={dimensions.height * (window.devicePixelRatio || 1)}
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					width: dimensions.width + "px",
					height: dimensions.height + "px",
					pointerEvents: "none",
					zIndex: z - 1,
				}}
				ref={canvasRef}
			></canvas>
			{props.children}
		</OverlayContext.Provider>
	)

	return createPortal(portalContent, document.body)
}
