import { PropsWithChildren, useContext } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { Placement } from "@popperjs/core"
import { PopperWrap } from "./PopperWrap"

type TPopupProps = {
	placement: Placement
	/** Default to target index 0 */
	target_index?: number
} & PropsWithChildren

export function Popup(props: TPopupProps) {
	const targ_ctx = useContext(ScreenTargetsContext)

	if (!targ_ctx) {
		throw new Error("Popup must be used within a ScreenTargetsProvider")
	}

	const { placement = "bottom-start", target_index = 0 } = props
	const target = targ_ctx.boxes[target_index] || null

	return target == null ? null : (
		<PopperWrap placement={placement} target={target}>
			{props.children}
		</PopperWrap>
	)
}
