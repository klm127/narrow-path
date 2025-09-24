import { useMemo } from "react"

type FlexAble = string | Record<string, any> | Function

export function useFlexMemo<T>(value: T) {
	if (typeof value === "function") {
		return useMemo(() => value, [value])
	} else if (typeof value === "object") {
		return useMemo(() => value, [JSON.stringify(value)])
	} else if (typeof value === "string") {
		return useMemo(() => value, [value])
	}
}
