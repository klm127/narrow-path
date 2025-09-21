import { PropsWithChildren, RefObject } from "react"
import { TTargetBox } from "../../Target"
import { TArrowPointing } from "./stepper.custom-components.types"

const MARGIN_POS_CHECK = 10

type TProps = {
	pad: {
		h: number
		w: number
	}
	popupContainer: RefObject<HTMLElement | null>
	target: TTargetBox | undefined | null
}

type TPositionerReturn = {
	pos: { x: number; y: number }
	arrow_pointing: TArrowPointing
}

export function useArrowLocation(props: TProps): TPositionerReturn {
	if (!props.target || !props.popupContainer.current)
		return {
			pos: { x: 0, y: 0 },
			arrow_pointing: "none",
		}
	const arrowPad = props.pad

	const target = {
		x: props.target.x,
		y: props.target.y,
		width: props.target.width,
		height: props.target.height,
		bottom: props.target.y + props.target.height,
		right: props.target.x + props.target.width,
		c_left: {
			x: props.target.x,
			y: props.target.y + props.target.height / 2,
		},
		c_right: {
			x: props.target.x + props.target.width,
			y: props.target.y + props.target.height / 2,
		},
		c_top: {
			x: props.target.x + props.target.width / 2,
			y: props.target.y,
		},
		c_bottom: {
			x: props.target.x + props.target.width / 2,
			y: props.target.y + props.target.height,
		},
	}

	const popup = props.popupContainer.current.getBoundingClientRect()

	const is_target_above_popup = target.bottom < popup.top + MARGIN_POS_CHECK
	const is_target_below_popup = target.y > popup.bottom - MARGIN_POS_CHECK
	const is_target_left_of_popup = target.right < popup.left + MARGIN_POS_CHECK
	const is_target_right_of_popup = target.x > popup.right - MARGIN_POS_CHECK

	if (is_target_right_of_popup) {
		if (target.c_left.y + arrowPad.h < popup.top) {
			target.c_left.y = popup.top + arrowPad.h
		} else if (target.c_left.y - arrowPad.h > popup.bottom) {
			target.c_left.y = popup.bottom - arrowPad.h
		}
		target.c_left.x = popup.right
	} else if (is_target_left_of_popup) {
		if (target.c_right.y + arrowPad.h < popup.top) {
			target.c_right.y = popup.top + arrowPad.h
		} else if (target.c_right.y - arrowPad.h > popup.bottom) {
			target.c_right.y = popup.bottom - arrowPad.h
		}
		target.c_right.x = popup.left
	} else if (is_target_above_popup) {
		if (target.c_bottom.x + arrowPad.w < popup.left) {
			target.c_bottom.x = popup.left + arrowPad.w
		} else if (target.c_bottom.x - arrowPad.w > popup.right) {
			target.c_bottom.x = popup.right - arrowPad.w
		}
		target.c_bottom.y = popup.top
	} else if (is_target_below_popup) {
		if (target.c_top.x + arrowPad.w < popup.left) {
			target.c_top.x = popup.left + arrowPad.w
		} else if (target.c_top.x - arrowPad.w > popup.right) {
			target.c_top.x = popup.right - arrowPad.w
		}
		target.c_top.y = popup.bottom
	}

	let divpos = { x: 0, y: 0 }
	let arrow_pointing = "up" as TPositionerReturn["arrow_pointing"]

	if (is_target_above_popup) {
		divpos = target.c_bottom
		arrow_pointing = "up"
	} else if (is_target_below_popup) {
		divpos = target.c_top
		arrow_pointing = "down"
	} else if (is_target_left_of_popup) {
		divpos = target.c_right
		arrow_pointing = "left"
	} else if (is_target_right_of_popup) {
		divpos = target.c_left
		arrow_pointing = "right"
	}

	return {
		pos: divpos,
		arrow_pointing,
	}
}
