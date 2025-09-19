import { CSSProperties } from "react"
import {
	TStepperContentComponent,
	TStepperContentComponentProps,
} from "./stepper.custom-components.types"
import { makeComponentPart } from "./makeComponentPart"
import { StepperNavCustom } from "./StepperNavButtonsCustom"

/** Props for the styled navigation buttons factory. */
export type TStepperNavButtonsStyledComponentFactoryProps<TCtx> = {
	container?: string | CSSProperties | TStepperContentComponent<TCtx>
	waiting?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	title?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	description?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	previousButton?:
		| string
		| CSSProperties
		| TStepperContentComponent<TCtx>
		| null
	nextButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	restartButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	exitButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
}

/**
 * Create a custom component for the stepper navigation buttons using styled components or inline styles. For each prop, you can provide either a string (which will be used as the className), a CSSProperties object (which will be applied as inline styles), or a custom component function that receives the stepper context and props.
 */
export function StepperNavButtonsStyledComponentFactory<TCtx>(
	props: TStepperNavButtonsStyledComponentFactoryProps<TCtx>
) {
	const Container = makeComponentPart<TCtx, "div">("div", props.container, {
		width: "100%",
		position: "fixed",
		pointerEvents: "auto",
		padding: "4px",
		top: 0,
		left: 0,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "rgba(255, 255, 255, 0.5)",
		gap: "10px",
	})

	const Waiting = makeComponentPart<TCtx, "h4">("h4", {
		fontStyle: "italic",
		minWidth: "200px",
		maxWidth: "400px",
		textAlign: "center",
	})

	const Title = makeComponentPart<TCtx, "h4">("h4", props.title, {
		minWidth: "200px",
		maxWidth: "400px",
		textAlign: "center",
	})

	const Previous = makeComponentPart<TCtx, "button">(
		"button",
		props.previousButton
	)
	const Next = makeComponentPart<TCtx, "button">("button", props.nextButton)
	const Restart = makeComponentPart<TCtx, "button">(
		"button",
		props.restartButton
	)

	const Exit = makeComponentPart<TCtx, "button">("button", props.exitButton)

	return (
		<StepperNavCustom>
			{(props: TStepperContentComponentProps<TCtx>) => (
				<Container {...props}>
					<Restart {...props} onClick={props.stepper.restart}>
						Restart
					</Restart>
					<Previous
						onClick={props.stepper.prev}
						disabled={props.stepper.index <= 0 || props.stepper.waiting}
						{...props}
					>
						Previous
					</Previous>
					{props.stepper.waiting ? (
						<Waiting>Waiting...</Waiting>
					) : (
						<Title {...props}>
							{props.stepper.index} - {props.data.title}
						</Title>
					)}
					<Next
						onClick={props.stepper.next}
						disabled={props.stepper.waiting || props.stepper.onLastStep}
						{...props}
					>
						Next{" "}
					</Next>
					<Exit onClick={() => props.stepper.setRunning(false)} {...props}>
						Exit
					</Exit>
				</Container>
			)}
		</StepperNavCustom>
	)
}
