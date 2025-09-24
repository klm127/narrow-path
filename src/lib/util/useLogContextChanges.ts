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

export function useLogChanges<T>(label: string, val: T) {
	const prevRef = useRef<T | null>(null)

	useEffect(() => {
		const prev = prevRef.current
		if (prev === null) {
			prevRef.current = val
			return
		}

		if (prev !== val) {
			const prev_type = typeof prev
			const next_type = typeof val
			if (prev_type !== next_type) {
				console.log(`${label} changed type`, { prev_type, next_type })
				prevRef.current = val
				return
			}
			if (typeof val !== "object") {
				console.log(`${label} changed`, { prev, next: val })
				prevRef.current = val
				return
			}
			if (val === null || prev === null) {
				console.log(`${label} changed`, { prev, next: val })
				prevRef.current = val
				return
			}

			const next_keys = Object.keys(val)
			const changes = {} as Record<string, any>
			const no_changes = [] as string[]
			for (let k of next_keys) {
				const prev_val = (prev as any)[k]
				const next_val = (val as any)[k]
				if (prev_val !== next_val) {
					changes[k] = {
						prev: prev_val,
						next: next_val,
					}
				} else {
					no_changes.push(k)
				}
			}
			if (Object.keys(changes).length === 0) {
				console.log(`${label} re-render: ref change only, no shallow changes`, {
					no_changes,
				})
			} else {
				console.log(`${label} changed:`, {
					changes,
					no_changes,
					prev: prev,
					next: val,
				})
			}
			prevRef.current = val
			return
		} else {
			console.log(`${label} re-render: no changes`)
		}
	})
}
