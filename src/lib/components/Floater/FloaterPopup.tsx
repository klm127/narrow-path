import { PropsWithChildren, useContext } from "react"
import { FloaterContext } from "./floater.context"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { TFloaterPlacement } from "./floater.types"

type TPopupProps = {
	/* Defaults to 0 */
	target_index?: number

	/* Defaults to 'auto' */
	placement?: TFloaterPlacement
} & PropsWithChildren

export function FloaterPopup(props: TPopupProps) {
	const floater_ctx = useContext(FloaterContext)
	const { target_index = 0, placement = "auto" } = props

	if (!floater_ctx)
		throw new Error("Floater.Popup must be used within a <Floater> component")

	const target_ctx = useContext(ScreenTargetsContext)

	if (!target_ctx)
		throw new Error("Floater.Popup must be used within a <Target> component")


	const PopupComponent = floater_ctx.popupComponent

	return PopupComponent === null ||
		typeof PopupComponent !== "function" ||
		target_ctx.boxes[target_index] === undefined ? null : (
		<PopupComponent
			placement={placement}
			target={target_ctx.boxes[target_index]}
		>
			{props.children}
		</PopupComponent>
	)
}
