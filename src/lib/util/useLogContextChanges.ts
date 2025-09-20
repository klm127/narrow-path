import { useEffect, useRef } from "react"

export function useLogContextChanges<T>(
	label: string,
	value: T,
	{ shallow = true, ignoreFunctions = true } = {}
) {
	const prevRef = useRef<T | null>(null)

	useEffect(() => {
		const prev = prevRef.current
		if (prev !== null) {
			const changes: Array<{ key: string; prev: any; next: any }> = []

			const keys = new Set([
				...Object.keys(prev as any),
				...Object.keys(value as any),
			])

			keys.forEach((k) => {
				const before = (prev as any)[k]
				const after = (value as any)[k]

				// Skip unchanged (shallow)
				if (before === after) return

				// Optionally ignore functions (often recreated each render)
				if (
					ignoreFunctions &&
					typeof after === "function" &&
					typeof before === "function"
				)
					return

				if (!shallow) {
					// For deep mode you could JSON.stringify (expensive) or implement a proper deep compare
					if (JSON.stringify(before) === JSON.stringify(after)) return
				}

				changes.push({ key: k, prev: before, next: after })
			})

			if (changes.length) {
				console.groupCollapsed(`${label} changed (${changes.length})`)
				changes.forEach((c) =>
					console.log(`%c${c.key}`, "color:#0bf", {
						prev: c.prev,
						next: c.next,
					})
				)
				console.groupEnd()
			} else {
				console.log(`${label} re-render: no (shallow) changes`)
			}
		}
		prevRef.current = value
	}, [value, shallow, ignoreFunctions, label])
}
