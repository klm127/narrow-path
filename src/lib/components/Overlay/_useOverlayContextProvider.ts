import { useCallback, useEffect, useRef, useState } from "react"

export function useOverlayContextProvider() {
	const [CutoutTarget, setCutoutTarget] = useState<HTMLElement | null>(null)

	const [cutout, setCutoutPosition] = useState<{
		x: number
		y: number
		width: number
		height: number
	} | null>(null)

	const [updatePos, setUpdatePos] = useState(false)

	useEffect(() => {
		if (CutoutTarget) {
			const rect = CutoutTarget.getBoundingClientRect()
			setCutoutPosition({
				x: rect.left,
				y: rect.top,
				width: rect.width,
				height: rect.height,
			})
		} else {
			setCutoutPosition(null)
		}
	}, [CutoutTarget, updatePos])

	const updateScroll = useCallback(() => {
		setUpdatePos((v) => !v)
	}, [setUpdatePos])

	useEffect(() => {
		const handleScroll = () => {
			updateScroll()
		}

		window.addEventListener("scroll", handleScroll)
		return () => {
			window.removeEventListener("scroll", handleScroll)
		}
	}, [updateScroll])

	return {
		setCutoutTarget,
		cutout,
		updateScroll,
	}
}
