import { useState } from "react"
import createStepper from "../../lib/components/Stepper"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"
import { TValidStepEntry } from "../../lib/components/Stepper/step.types"
import { waitForElementToQuery } from "../../lib/util/waitForElement"
import { StepperPopupContentStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperPopupContentStyledComponentFactory"
import { StepperNavButtonsStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperNavButtonsStyledComponentFactory"

const Stepper = createStepper<{
	setCollapsible1: (to: boolean) => void
}>()

export function Page_StepperTest() {
	const [divShowing, setDivShowing] = useState(false)
	const [waiting, setWaiting] = useState(false)

	const setCollapsible1 = (to: boolean) => {
		if (to === false) {
			setDivShowing(false)
			setWaiting(false)
			return
		}
		if (waiting === true) return
		setWaiting(true)
		setTimeout(() => {
			setWaiting(false)
			setDivShowing(true)
		}, 1000)
	}

	const [running, setRunning] = useState(false)

	return (
		<>
			<h1>Stepper Test!</h1>
			<TestTable />
			<TestList />
			<div
				style={{
					backgroundColor: "gray",
					color: "white",
					padding: 6,
					cursor: "pointer",
				}}
				onClick={() => setCollapsible1(!divShowing)}
			>
				{divShowing === true
					? "Showing"
					: waiting === true
					? "Waiting..."
					: "Hidden"}{" "}
			</div>
			{divShowing === true ? (
				<div
					id="div-content"
					style={{
						color: "darkgreen",
						padding: 5,
						borderLeft: "1px dotted black",
					}}
				>
					Div is showing!
				</div>
			) : null}
			<button onClick={() => setRunning(!running)}>
				Toggle Running ({running ? "ON" : "OFF"})
			</button>
			<div style={{ height: "3000px", border: "1px dotted green" }}>
				Big div content
			</div>
			<Stepper
				steps={[
					{
						type: "step",
						title: "Welcome to start",
						content: "This is the start of the stepper demo.",
						target: {
							type: "none",
						},
						placement: "auto",
					},
					{
						type: "step",
						custom_id: "start",
						title: "This the initial test step.",
						content: "Ok",
						target: {
							type: "none",
						},
						placement: "auto",
					},
					{
						type: "step",
						title: "This is a second test step.",
						content: "Ok",
						target: "#li1",
						onAfterEnter: async (props) => {
							props.ctx.setCollapsible1(false)
						},
					},
					{
						type: "step",
						title: "This is a delayed test step",
						content: "Waits for content to appear before showing",
						target: "#div-content",
						onBeforeEnter: async (props) => {
							console.log("onBeforeEnter for delayed step", props)
							props.ctx.setCollapsible1(true)
							const el = await waitForElementToQuery("#div-content", 10000)
							if (!el) return false
							return true
						},
					},
					{
						title: "This checks a column",
						content: "Ok",
						target: "#col1",
						scollWatch: "#table-container",
						placement: "left",
					},
				]}
				context={{
					setCollapsible1,
				}}
				running={running}
			>
				<Stepper.Debug />
				<Stepper.CustomStyledPopup
					container={{
						backgroundColor: "yellow",
						fontFamily: "monospace",
					}}
					title={{
						color: "red",
					}}
					nextButton={{
						padding: "4px",
					}}
					prevButton={(props) => (
						<div onClick={props.stepper.prev} style={{ cursor: "pointer" }}>
							Previous
						</div>
					)}
				/>
				<Stepper.CustomStyledNav />
			</Stepper>
		</>
	)
}
