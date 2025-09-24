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

	/** First target is top left, second is bottom right */
	CorneredArea: TargetCorneredArea,

	/** More performance-intensive, but useful for tracking animations. Updates every N milliseconds. */
	TimedWatch: TimedWatch,

	/** Internal */
	QueriedArea: TargetExplicitQueriedCorneredArea,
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

function TargetCorneredArea(props: PropsWithChildren) {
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
		if (subCtx.boxes.length < 2) {
			warn("Target.Area is intended to be used with multiple targets.")
			return
		}

		const topLeft = subCtx.boxes[0]
		const bottomRight = subCtx.boxes[1]

		const minMax = {
			minX: topLeft.x,
			minY: topLeft.y,
			maxX: bottomRight.x + bottomRight.width,
			maxY: bottomRight.y + bottomRight.height,
		}

		setZone(minMax)
		setIsZoneReady(true)
	}, [subCtx.boxes, warn, setIsZoneReady])

	const zoneRef = useRef(zone)
	useEffect(() => {
		if (!isZoneReady) return
		if (areaRef.current) {
			if (
				!zoneRef.current ||
				zoneRef.current.minX !== zone.minX ||
				zoneRef.current.minY !== zone.minY ||
				zoneRef.current.maxX !== zone.maxX ||
				zoneRef.current.maxY !== zone.maxY
			) {
				requestAnimationFrame(() => {
					parentCtx.update()
				})
			}
			zoneRef.current = zone
		}
	}, [zone, parentCtx.update, isZoneReady])

	useEffect(() => {
		if (!areaRef.current) return
		const current = areaRef.current
		const getEl = () => current as HTMLElement
		parentCtx.addTarget(getEl)
		return () => parentCtx.removeTarget(getEl)
	}, [parentCtx.addTarget, parentCtx.removeTarget, isZoneReady])

	const positionRef = useRef(zone)
	useEffect(() => {
		positionRef.current = zone
	}, [zone])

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

type TExplicitProps = {
	topLeft: string
	bottomRight: string
}
function TargetExplicitQueriedCorneredArea(props: TExplicitProps) {
	const parentCtx = useContext(ScreenTargetsContext)

	if (!parentCtx) {
		throw new Error("Target.Area must be used within a Target context.")
	}

	const { warn } = useContext(WarningContext)

	const ref = useRef<HTMLDivElement | null>(null)

	const [zone, setZone] = useState<{
		left: number
		top: number
		width: number
		height: number
	}>()

	useEffect(() => {
		const tl_el = document.querySelector<HTMLElement>(props.topLeft)
		if (!tl_el) {
			warn(`No element found for area top left selector: ${props.topLeft}`)
			return
		}
		const br_el = document.querySelector<HTMLElement>(props.bottomRight)
		if (!br_el) {
			warn(
				`No element found for area bottom right selector: ${props.bottomRight}`
			)
			return
		}
		const bb_tl = tl_el.getBoundingClientRect()
		const bb_br = br_el.getBoundingClientRect()

		const tlx = bb_tl.x
		const tly = bb_tl.y

		const width = bb_br.x + bb_br.width - bb_tl.x
		const height = bb_br.y + bb_br.height - bb_tl.y

		setZone((old) => {
			if (
				old &&
				old.top === tly &&
				old.left === tlx &&
				old.width === width &&
				old.height === height
			) {
				return old
			}
			return {
				left: tlx,
				top: tly,
				width: width,
				height: height,
			}
		})
	}, [props.topLeft, props.bottomRight])

	useEffect(() => {
		if (!zone) return
		const getEl = () => ref.current as HTMLElement
		parentCtx.addTarget(getEl)
		return () => parentCtx.removeTarget(getEl)
	}, [zone, parentCtx.addTarget, parentCtx.removeTarget])

	return createPortal(
		zone ? (
			<div
				style={{
					position: "fixed",
					left: zone.left,
					top: zone.top,
					width: zone.width,
					height: zone.height,
					pointerEvents: "none",
					visibility: "hidden",
				}}
				ref={ref}
			></div>
		) : (
			<></>
		),
		document.body
	)
}
