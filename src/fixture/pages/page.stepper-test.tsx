import { useState } from "react"
import createStepper from "../../lib/components/Stepper"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"
import { TValidStepEntry } from "../../lib/components/Stepper/step.types"
import { waitForElementToQuery } from "../../lib/util/waitForElement"
import { StepperPopupContentStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperPopupContentStyledComponentFactory"
import { StepperNavButtonsStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperNavButtonsStyledComponentFactory"

import "./move-anim.css"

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

	const [custom_stepstart_id, setCustomStepStart] = useState<
		string | undefined
	>(undefined)

	const gotoWrap = (to: string) => {
		setCustomStepStart(undefined)
		setTimeout(() => {
			setCustomStepStart(to)
		}, 10)
	}

	return (
		<>
			<h1>Stepper Test!</h1>
			<div style={{ position: "relative", height: "30px" }}>
				<div className="sideMoving" id="side-moving">
					Side Moving!
				</div>
			</div>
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
			<button onClick={() => gotoWrap("step2")}>Go to Step 2</button>
			<div style={{ height: "3000px", border: "1px dotted green" }}>
				<div style={{ width: "100%", overflowX: "auto" }} id="x-div">
					<div style={{ width: "300%", position: "relative" }}>
						Ok
						<div style={{ position: "absolute", top: 0, right: 0 }} id="last-x">
							Last
						</div>
					</div>
				</div>
			</div>
			<Stepper
				// blockOverlay
				overlayColor="rgba(0,0,100,0.3)"
				goToStep={custom_stepstart_id}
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
						title: "Custom Content",
						content: "Custom Content did not render.",
						async onAfterEnter(props) {
							this.content = Date.now().toString()
							console.log(this)
						},
					},
					{
						type: "step",
						title: "This step targets an item far to the right",
						content: "Scroll right to see the target.",
						target: "#last-x",
						scrollWatch: "#x-div",
						placement: "auto",
					},
					{
						type: "step",
						title: "This step targets a moving element",
						content: "The step should follow the element as it moves.",
						target: "#side-moving",
						placement: "bottom",
						intervalWatch: true,
					},
					{
						type: "step",
						title: "This is a second test step.",
						custom_id: "step2",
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
						scrollWatch: "#table-container",
						placement: "left",
					},
				]}
				context={{
					setCollapsible1,
				}}
				running={running}
				setRunning={setRunning}
			>
				{/* <Stepper.Debug /> */}
				<Stepper.CustomStyledPopup />
				<Stepper.CustomStyledNav />
			</Stepper>
		</>
	)
}
