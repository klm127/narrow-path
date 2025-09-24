import { ComponentProps, createElement, CSSProperties, useMemo } from "react"
import {
	TStepperContentComponent,
	TStepperContentComponentProps,
} from "./stepper.custom-components.types"
import { StepperPopupContentCustom } from "./StepperPopupContentCustom"
import { makeComponentPart } from "./makeComponentPart"
import { useFlexMemo } from "../../../util/useFlexMemo"

/** Props for the styled popup content factory. */
export type TStepperPopupContentStyledComponentFactoryProps<TCtx> = {
	container?: string | CSSProperties | TStepperContentComponent<TCtx>
	title?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	description?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	waiting?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	nextButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	prevButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
	restartButton?: string | CSSProperties | TStepperContentComponent<TCtx> | null
}

export function StepperPopupContentStyledComponentFactory<TCtx>(
	props: TStepperPopupContentStyledComponentFactoryProps<TCtx>
) {
	const containerMemo = useFlexMemo(props.container)
	const titleMemo = useFlexMemo(props.title)
	const descriptionMemo = useFlexMemo(props.description)
	const waitingMemo = useFlexMemo(props.waiting)
	const nextButtonMemo = useFlexMemo(props.nextButton)
	const prevButtonMemo = useFlexMemo(props.prevButton)
	const restartButtonMemo = useFlexMemo(props.restartButton)

	const components = useMemo(
		() => ({
			Container: makeComponentPart<TCtx, "div">("div", props.container, {
				maxWidth: "400px",
				backgroundColor: "white",
				padding: "5px",
				pointerEvents: "auto",
				position: "relative",
				// margin: "3px",
			}),
			Title: makeComponentPart<TCtx, "h5">("h5", props.title),
			Description: makeComponentPart<TCtx, "p">("p", props.description),
			Waiting: makeComponentPart<TCtx, "div">("div", props.waiting, {
				marginTop: "10px",
				fontStyle: "italic",
			}),
			ButtonContainer: makeComponentPart<TCtx, "div">("div", {
				display: "flex",
				justifyContent: "center",
				marginTop: "10px",
			}),

			NextButton: makeComponentPart<TCtx, "button">(
				"button",
				props.nextButton,
				{
					marginRight: "15px",
				}
			),

			PrevButton: makeComponentPart<TCtx, "button">(
				"button",
				props.prevButton,
				{
					marginLeft: "15px",
				}
			),

			CloseButton: makeComponentPart<TCtx, "button">(
				"button",
				props.restartButton
			),

			Restartbutton: makeComponentPart<TCtx, "button">(
				"button",
				props.restartButton
			),
		}),
		[
			containerMemo,
			titleMemo,
			descriptionMemo,
			waitingMemo,
			nextButtonMemo,
			prevButtonMemo,
			restartButtonMemo,
		]
	)

	const MemoizedContent = useMemo(() => {
		return (inner_props: TStepperContentComponentProps<TCtx>) => {
			const {
				Container,
				Title,
				Description,
				Waiting,
				ButtonContainer,
				NextButton,
				PrevButton,
				CloseButton,
				Restartbutton,
			} = components

			return (
				<>
					<Container {...inner_props}>
						<Title {...inner_props}>{inner_props.data.title}</Title>
						<Description {...inner_props}>
							{inner_props.data.content}
						</Description>
						{inner_props.stepper.waiting ? (
							<Waiting {...inner_props}>Waiting...</Waiting>
						) : null}
						<ButtonContainer {...inner_props}>
							<CloseButton
								onClick={() => {
									console.log("close clicked")
									inner_props.stepper.setRunning(false)
								}}
								{...inner_props}
							>
								Close
							</CloseButton>
							<PrevButton
								onClick={inner_props.stepper.prev}
								disabled={
									inner_props.stepper.waiting || inner_props.stepper.index === 0
								}
								{...inner_props}
							>
								Prev
							</PrevButton>
							<NextButton
								disabled={
									inner_props.stepper.waiting || inner_props.stepper.onLastStep
								}
								onClick={inner_props.stepper.next}
								{...inner_props}
							>
								Next
							</NextButton>
							<Restartbutton
								{...inner_props}
								onClick={inner_props.stepper.restart}
							>
								Restart
							</Restartbutton>
						</ButtonContainer>
					</Container>
				</>
			)
		}
	}, [components])

	return (
		<StepperPopupContentCustom<TCtx>>
			{MemoizedContent}
		</StepperPopupContentCustom>
	)
}
