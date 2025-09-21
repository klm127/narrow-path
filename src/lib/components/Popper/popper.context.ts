import { createContext, useContext, useState } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { Placement } from "@popperjs/core"
import { TPopperWrapComponent } from "./popper.types"
import { PopperPlacer } from "./popperPlacer"

type TPopupProps = {
	placement: Placement
	popperOffset?: [number, number]
}

export function usePopperProvider(props: TPopupProps) {
	const target_ctx = useContext(ScreenTargetsContext)

	if (!target_ctx) {
		throw new Error("Popper must be used within a ScreenTargetsProvider")
	}

	const { placement = "bottom-start" } = props
	const target = target_ctx.boxes[0] || null

	const offset = props.popperOffset || [0, 0]

	return { target, placement, offset }
}

export const PopperContext = createContext<ReturnType<
	typeof usePopperProvider
> | null>(null)
