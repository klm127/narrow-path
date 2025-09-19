import {
	PropsWithChildren,
	use,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react"
import { ScreenTargetsContext } from "./screenTarget.context"
import { useScreenTargetsProvider } from "./screenTarget.context"

import { ScrollWatch } from "./ScrollWatch"
import { WarningContext } from "../contexts/warning.context"
import { createPortal } from "react-dom"
import { TimedWatch } from "./TimedWatch"

/**
 * Namespace for Target components. Calling the default Target component will render its children within a ScreenTargetsProvider if one is not already present. Generally you will want something else to be the provider.
 */
const Target = Object.assign(TargetDefault, {
	/**
	 * Add a single target by CSS selector.
	 */
	Query: TargetQuery,
	/**
	 * Add multiple targets by CSS selector.
	 */
	QueryAll: TargetQueryAll,
	/**
	 * Add a target from a ref.
	 */
	FromRef: TargetFromRef,
	/** Add listeners to an element for scroll events to trigger additional target updates. (Such as a table scrolling independently of the page.) */
	ScrollWatch: ScrollWatch,

	Area: TargetArea,

	/** More performance-intensive, but useful for tracking animations. Updates every N milliseconds. */
	TimedWatch: TimedWatch,
})

export default Target
export { ScreenTargetsContext, useScreenTargetsProvider }

type TargetDefaultProps = PropsWithChildren
function TargetDefault(props: TargetDefaultProps) {
	const ctx = useContext(ScreenTargetsContext)

	if (!ctx) {
		const vals = useScreenTargetsProvider()
		return (
			<ScreenTargetsContext.Provider value={vals}>
				{props.children}
			</ScreenTargetsContext.Provider>
		)
	} else {
		return props.children
	}
}

type TargetQueryProps = {
	/** standard DOM query string */
	children: string
}

function TargetQuery(props: TargetQueryProps) {
	const ctx = useContext(ScreenTargetsContext)

	useEffect(() => {
		if (!ctx) {
			throw new Error(
				"ScreenTarget must be used within a ScreenTargetsProvider"
			)
		}
		const el = document.querySelector<HTMLElement>(props.children)
		if (!el) {
			console.warn(`No element found for selector: ${props.children}`)
			return
		}
		const getEl = () => el
		ctx.addTarget(getEl)
		return () => ctx.removeTarget(getEl)
	}, [props.children, ctx.addTarget, ctx.removeTarget])

	return null
}

type TargetQueryAllProps = {
	/** standard DOM query string */
	children: string
}

function TargetQueryAll(props: TargetQueryAllProps) {
	const ctx = useContext(ScreenTargetsContext)

	useEffect(() => {
		if (!ctx) {
			throw new Error(
				"ScreenTarget must be used within a ScreenTargetsProvider"
			)
		}
		const els = Array.from(
			document.querySelectorAll<HTMLElement>(props.children)
		)
		if (els.length === 0) return

		const getEls = els.map((el) => () => el)
		ctx.addTarget(getEls)
		return () => ctx.removeTarget(getEls)
	}, [ctx.addTarget, ctx.removeTarget, props.children])
	return null
}

type TargetFromRefProps = {
	/** an HTMLElement or null */
	children: HTMLElement | null
}

function TargetFromRef(props: TargetFromRefProps) {
	const ctx = useContext(ScreenTargetsContext)

	useEffect(() => {
		if (!ctx) {
			throw new Error(
				"ScreenTarget must be used within a ScreenTargetsProvider"
			)
		}
		if (!props.children) return
		const getEl = () => props.children as HTMLElement
		ctx.addTarget(getEl)
		return () => ctx.removeTarget(getEl)
	}, [ctx.addTarget, ctx.removeTarget, props.children])

	return null
}

function TargetArea(props: PropsWithChildren) {
	const parentCtx = useContext(ScreenTargetsContext)
	const subCtx = useScreenTargetsProvider()
	const { warn } = useContext(WarningContext)

	if (!parentCtx) {
		throw new Error("Target.Area must be used within a Target context.")
	}

	const areaRef = useRef<HTMLElement | null>(null)

	const [zone, setZone] = useState<{
		minX: number
		maxX: number
		minY: number
		maxY: number
	}>({
		minX: 0,
		maxX: 0,
		minY: 0,
		maxY: 0,
	})
	const [isZoneReady, setIsZoneReady] = useState(false)

	useEffect(() => {
		if (subCtx.targets.length < 2) {
			warn("Target.Area is intended to be used with multiple targets.")
			return
		}
		const minMax = {
			minX: Infinity,
			minY: Infinity,
			maxX: -Infinity,
			maxY: -Infinity,
		}
		for (let i = 0; i < subCtx.boxes.length; i++) {
			const b = subCtx.boxes[i]
			if (b.x < minMax.minX) minMax.minX = b.x
			if (b.y < minMax.minY) minMax.minY = b.y
			if (b.x + b.width > minMax.maxX) minMax.maxX = b.x + b.width
			if (b.y + b.height > minMax.maxY) minMax.maxY = b.y + b.height
		}
		setZone(minMax)
		setIsZoneReady(true)
	}, [subCtx.targets, subCtx.boxes, warn, setIsZoneReady])

	useEffect(() => {
		if (!isZoneReady) return
		if (areaRef.current) {
			parentCtx.update()
			requestAnimationFrame(() => {
				parentCtx.update()
			})
		}
	}, [zone, parentCtx.update, isZoneReady])

	useEffect(() => {
		if (!areaRef.current) return
		const current = areaRef.current
		const getEl = () => areaRef.current as HTMLElement
		parentCtx.addTarget(getEl)
		return () => parentCtx.removeTarget(getEl)
	}, [parentCtx.addTarget, parentCtx.removeTarget, isZoneReady])

	return (
		<>
			<ScreenTargetsContext.Provider value={subCtx}>
				{props.children}
			</ScreenTargetsContext.Provider>
			{createPortal(
				<div
					style={{
						position: "fixed",
						left: zone.minX,
						top: zone.minY,
						width: zone.maxX - zone.minX,
						height: zone.maxY - zone.minY,
						pointerEvents: "none",
						visibility: "hidden",
					}}
					ref={areaRef as any}
				></div>,
				document.body
			)}
		</>
	)
}
