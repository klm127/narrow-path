import { useEffect, useRef } from "react"

/** Debug */
export function useWhyDidYouUpdate(name: string, props: Record<string, any>) {
	const previous = useRef<Record<string, any>>({})

	useEffect(() => {
		if (previous.current) {
			const allKeys = Object.keys({ ...previous.current, ...props })
			const changedKeys: Record<string, { from: any; to: any }> = {}

			allKeys.forEach((key) => {
				if (previous.current![key] !== props[key]) {
					changedKeys[key] = {
						from: previous.current![key],
						to: props[key],
					}
				}
			})

			if (Object.keys(changedKeys).length) {
				console.log("[why-did-you-update]", name, changedKeys)
			}
		}

		previous.current = props
	})
}
