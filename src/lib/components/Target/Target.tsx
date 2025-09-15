import { PropsWithChildren, use, useContext, useEffect } from "react"
import { ScreenTargetsContext } from "./screenTarget.context"
import { useScreenTargetsProvider } from "./screenTarget.context"

import { ScrollWatch } from "./ScrollWatch"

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
