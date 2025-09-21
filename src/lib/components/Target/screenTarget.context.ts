import { createContext, useCallback, useEffect, useRef, useState } from "react"

type TTargetRetriever = () => HTMLElement

/**
 * Set a series of screen targets and calculate their bounding boxes. Boxes are recalculated on scrolls and window resizes, or manually with the returned 'update' function.
 */
export function useScreenTargetsProvider() {
	const [targets, setTargets] = useState<Array<() => HTMLElement>>([])

	const addTarget = useCallback(
		(el: TTargetRetriever | TTargetRetriever[]) => {
			if (Array.isArray(el)) {
				setTargets((t) => [...t, ...el])
			} else {
				setTargets((t) => [...t, el])
			}
		},
		[setTargets]
	)

	const removeTarget = useCallback(
		(el: TTargetRetriever | TTargetRetriever[]) => {
			if (Array.isArray(el)) {
				setTargets((t) => t.filter((x) => !el.includes(x)))
				return
			} else {
				setTargets((t) => t.filter((x) => x !== el))
			}
		},
		[setTargets]
	)

	const [boxes, setBoxes] = useState<
		{
			x: number
			y: number
			width: number
			height: number
		}[]
	>([])

	const [updateTrigger, setUpdate] = useState(false)
	const [lastUpdateType, setLastUpdateType] = useState<
		"timed" | "scroll" | "resize" | undefined
	>()

	const update = useCallback(
		(type?: "scroll" | "timed" | "resize") => {
			setLastUpdateType(type)
			setUpdate((v) => !v)
		},
		[setLastUpdateType, setUpdate]
	)

	const clearUpdateType = useCallback(() => {
		setLastUpdateType(undefined)
	}, [setLastUpdateType])

	/** Create bounding boxes whenever the targets change or update is triggered. */
	useEffect(() => {
		const new_boxes = [] as (typeof boxes)[number][]
		for (let t of targets) {
			const rect = t().getBoundingClientRect()
			new_boxes.push({
				x: rect.left,
				y: rect.top,
				width: rect.width,
				height: rect.height,
			})
		}
		setBoxes(new_boxes)
	}, [targets, updateTrigger])

	/** Update bounding boxes on window resize (after debounce) and all scroll events (no debounce) */
	const resizeDebounceTimerRef = useRef<ReturnType<typeof setTimeout>>(null!)
	useEffect(() => {
		const resize = () => {
			if (resizeDebounceTimerRef.current) {
				clearTimeout(resizeDebounceTimerRef.current)
			}
			resizeDebounceTimerRef.current = setTimeout(() => {
				update("resize")
			}, 100)
		}

		const scroll = () => {
			update("scroll")
		}

		window.addEventListener("scroll", scroll)
		window.addEventListener("resize", resize)

		return () => {
			window.removeEventListener("scroll", scroll)
			window.removeEventListener("resize", resize)
		}
	})

	return {
		/** calculated bounding box for each screen target */
		boxes,
		/** all registered screen targets */
		targets,
		/** add a target */
		addTarget,
		/** remove a target */
		removeTarget,
		/** trigger a bounding box update for all targets */
		update,
		updateTrigger,
		lastUpdateType,
		clearUpdateType,
	}
}

/**
 * Access a series of screen targets and their bounding boxes, reliably updated to each target's real screen position.
 */
export const ScreenTargetsContext = createContext<
	ReturnType<typeof useScreenTargetsProvider>
>(null!)
