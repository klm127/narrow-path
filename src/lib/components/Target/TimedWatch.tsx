import { useContext, useEffect } from "react"
import { ScreenTargetsContext } from "./screenTarget.context"
import { WarningContext } from "../contexts/warning.context"

type TimedWatchProps = {
	/** Default 50 */
	interval?: number
	/** Stop timed watch after a period */
	stopAfterMs?: number
}

export function TimedWatch(props: TimedWatchProps) {
	const ctx = useContext(ScreenTargetsContext)

	const { interval = 50, stopAfterMs } = props

	if (!ctx) {
		throw new Error("TimedWatch must be used within a Target component")
	}
	useEffect(() => {
		const interval = setInterval(() => {
			ctx.update("timed")
		}, props.interval)
		let timeout: number = undefined!
		if (props.stopAfterMs !== undefined) {
			timeout = setTimeout(() => clearInterval(interval), props.stopAfterMs)
		}
		return () => {
			clearTimeout(timeout)
			clearInterval(interval)
		}
	}, [interval, stopAfterMs])

	return null
}
