import { TStepperContentComponentProps } from "./stepper.custom-components.types"

export function StepperNavButtonsDefault<Ctx>(
	props: TStepperContentComponentProps<Ctx>
) {
	return (
		<div
			style={{
				width: "100%",
				position: "fixed",
				backgroundColor: "yellow",
				pointerEvents: "auto",
				padding: "4px",
				top: 0,
				left: 0,
				display: "flex",
				justifyContent: "center",
			}}
		>
			{props.stepper.waiting ? (
				<span>loading...</span>
			) : (
				<div>
					<button onClick={props.stepper.prev}>Previous</button>
					<span>
						{props.stepper.index} -{" "}
						{props.data.title ? props.data.title : "..."}
					</span>
					<button onClick={props.stepper.next}>Next</button>
				</div>
			)}
		</div>
	)
}
