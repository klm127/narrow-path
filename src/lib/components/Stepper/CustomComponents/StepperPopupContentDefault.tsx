import { TTargetBox } from "../../Target"
import { TStepRaw } from "../step.types"
import { TStepperContext } from "../stepper.context"
import { TStepperContentComponentProps } from "./stepper.custom-components.types"

export function StepperPopupContentDefault<Ctx>(
	props: TStepperContentComponentProps<Ctx>
) {
	return (
		<div
			style={{
				maxWidth: "200px",
				backgroundColor: "white",
				padding: "5px",
				pointerEvents: "auto",
				margin: "3px",
			}}
		>
			<h5>{props.data.title}</h5>
			<p>{props.data.content}</p>
			<div
				style={{
					display: "flex",
					flexDirection: "row",
					gap: "5px",
				}}
			>
				{props.stepper.waiting ? <span>...</span> : null}
				{props.stepper.index >= 0 && props.stepper.onLastStep == false ? (
					<button onClick={props.stepper.next} disabled={props.stepper.waiting}>
						Next
					</button>
				) : null}
				{props.stepper.index > 0 ? (
					<button onClick={props.stepper.prev} disabled={props.stepper.waiting}>
						Previous
					</button>
				) : null}
				{props.stepper.onLastStep ? (
					<button
						onClick={props.stepper.restart}
						disabled={props.stepper.waiting}
					>
						Restart
					</button>
				) : null}
			</div>
		</div>
	)
}
