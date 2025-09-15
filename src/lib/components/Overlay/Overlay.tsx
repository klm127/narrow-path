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

export function OverlayBase(props: PropsWithChildren) {
	const ctx_vals = useOverlayProvider()
	const z = useZIndex()

	useEffect(() => {
		const el = document.createElement("canvas")
		el.width = window.innerWidth
		el.height = window.innerHeight
		el.style = `position:fixed; top:0; left:0; width:100vw; height:100vh; pointer-events:none; z-index: ${z.zIndex};`
		document.body.appendChild(el)
		const ctx2d = el.getContext("2d")
		if (ctx2d) {
			ctx_vals.setCtx2d(ctx2d)
		}
		return () => {
			el.remove()
		}
	}, [z.zIndex, ctx_vals.setCtx2d])

	return (
		<OverlayContext.Provider value={ctx_vals}>
			{props.children}
		</OverlayContext.Provider>
	)
}
