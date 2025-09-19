import { ComponentProps, createElement, CSSProperties } from "react"
import {
	TStepperContentComponent,
	TStepperContentComponentProps,
} from "./stepper.custom-components.types"
import { StepperPopupContentCustom } from "./StepperPopupContentCustom"
import { makeComponentPart } from "./makeComponentPart"

type TStepperPopupContentStyledComponentFactoryProps<TCtx> = {
	container?: string | CSSProperties | TStepperContentComponent<TCtx>
	title?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	description?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	waiting?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	nextButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	prevButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	restartButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	arrowProps?: string | CSSProperties | TStepperContentComponent<TCtx> | null
}

export function StepperPopupContentStyledComponentFactory<TCtx>(
	props: TStepperPopupContentStyledComponentFactoryProps<TCtx>
) {
	const Container = makeComponentPart<TCtx, "div">("div", props.container, {
		maxWidth: "400px",
		backgroundColor: "white",
		padding: "5px",
		pointerEvents: "auto",
		position: "relative",
		margin: "3px",
	})

	const Title = makeComponentPart<TCtx, "h5">("h5", props.title)

	const Description = makeComponentPart<TCtx, "p">("p", props.description)

	const Waiting = makeComponentPart<TCtx, "div">("div", props.waiting, {
		marginTop: "10px",
		fontStyle: "italic",
	})

	const ButtonContainer = makeComponentPart<TCtx, "div">("div", {
		display: "flex",
		justifyContent: "space-between",
		marginTop: "10px",
	})

	const NextButton = makeComponentPart<TCtx, "button">(
		"button",
		props.nextButton
	)

	const PrevButton = makeComponentPart<TCtx, "button">(
		"button",
		props.prevButton
	)

	const CloseButton = makeComponentPart<TCtx, "button">(
		"button",
		props.restartButton
	)

	const Restartbutton = makeComponentPart<TCtx, "button">(
		"button",
		props.restartButton
	)

	const ArrowComponent = makeComponentPart<TCtx, "div">("div", props.arrowProps)

	return (
		<StepperPopupContentCustom<TCtx>>
			{(props) => {
				return (
					<>
						<Container {...props}>
							<Title {...props}>{props.data.title}</Title>
							<Description {...props}>{props.data.content}</Description>
							{props.stepper.waiting ? (
								<Waiting {...props}>Waiting...</Waiting>
							) : null}
							<ButtonContainer {...props}>
								<CloseButton
									onClick={() => props.stepper.setRunning(false)}
									{...props}
								>
									Close
								</CloseButton>
								{props.stepper.index > 0 ? (
									<PrevButton
										onClick={props.stepper.prev}
										disabled={props.stepper.waiting}
										{...props}
									>
										Prev
									</PrevButton>
								) : null}
								{!props.stepper.onLastStep ? (
									<NextButton
										disabled={props.stepper.waiting}
										onClick={props.stepper.next}
										{...props}
									>
										Next
									</NextButton>
								) : null}
								<Restartbutton {...props} onClick={props.stepper.restart}>
									Restart
								</Restartbutton>
							</ButtonContainer>
						</Container>
					</>
				)
			}}
		</StepperPopupContentCustom>
	)
}
