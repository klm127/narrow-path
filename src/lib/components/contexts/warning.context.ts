import { createContext, useCallback } from "react"

type TProps = {
	/** default false; silence all warnings */
	silence?: boolean
}
function useWarningContextProvider(props: TProps) {
	const warn = useCallback(
		(...data: any[]) => {
			if (props.silence) return
			console.warn(...data)
		},
		[props.silence]
	)

	return { warn }
}

export const WarningContext = createContext<
	ReturnType<typeof useWarningContextProvider>
>({
	warn: console.warn,
})
