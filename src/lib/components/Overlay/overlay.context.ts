import { createContext, useCallback, useEffect, useState } from "react"

export type TOverlayDrawingFunction = (canv: CanvasRenderingContext2D) => void

/** Return true if a mouse action passes through. Return false if not. */
export type TOverlayMouseFunction = (x: number, y: number) => boolean

export function useOverlayProvider() {
	const [ctx2d, setCtx2d] = useState<CanvasRenderingContext2D | null>(null)

	const [drawingFunctions, setDrawingFunctions] = useState<
		TOverlayDrawingFunction[]
	>([])

	const addDrawingFunction = useCallback(
		(fn: TOverlayDrawingFunction) => {
			setDrawingFunctions((fns) => [...fns, fn])
		},
		[setDrawingFunctions]
	)
	const removeDrawingFunction = useCallback(
		(fn: TOverlayDrawingFunction) => {
			setDrawingFunctions((fns) => fns.filter((f) => f !== fn))
		},
		[setDrawingFunctions]
	)

	useEffect(() => {
		if (!ctx2d) return
		ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight)
		for (let fn of drawingFunctions) {
			fn(ctx2d)
		}
	}, [ctx2d, drawingFunctions])

	return {
		drawingFunctions,
		addDrawingFunction,
		removeDrawingFunction,
		setCtx2d,
	}
}

export const OverlayContext = createContext<
	ReturnType<typeof useOverlayProvider>
>(null!)
