import { useState } from "react"
import createStepper from "../../lib/components/Stepper"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"
import { TValidStepEntry } from "../../lib/components/Stepper/step.types"
import { waitForElementToQuery } from "../../lib/util/waitForElement"
import { StepperPopupContentStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperPopupContentStyledComponentFactory"
import { StepperNavButtonsStyledComponentFactory } from "../../lib/components/Stepper/CustomComponents/StepperNavButtonsStyledComponentFactory"

import "./move-anim.css"
import { useStepperControls } from "../../lib/components/Stepper/useStepperControls"

type MYCtx = {
	setCollapsible1: (to: boolean) => void
}

const Stepper = createStepper<MYCtx>()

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

	const [custom_stepstart_id, setCustomStepStart] = useState<
		string | undefined
	>(undefined)

	const gotoWrap = (to: string) => {
		setCustomStepStart(undefined)
		setTimeout(() => {
			setCustomStepStart(to)
		}, 0)
	}

	const [controls, setControls] = useStepperControls<MYCtx>()

	return (
		<>
			<h1>Stepper Test!</h1>
			<div style={{ position: "relative", height: "30px" }}>
				<div className="sideMoving" id="side-moving">
					Side Moving!
				</div>
			</div>
			<div>
				<span id="area1">Area 1</span>
				<div id="area2">Area2</div>
				<div>Area 3</div>
				<div
					style={{
						marginLeft: "20px",
						width: "100px",
						backgroundColor: "pink",
					}}
					id="area4"
				>
					area 4
				</div>
			</div>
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
			<button onClick={() => controls.setRunning(!controls.running)}>
				Toggle Running ({controls.running ? "ON" : "OFF"})
			</button>
			<div>{controls.running}</div>

			<div style={{ height: "3000px", border: "1px dotted green" }}>
				<div style={{ width: "100%", overflowX: "auto" }} id="x-div">
					<div style={{ width: "300%", position: "relative" }}>
						Ok
						<div
							style={{ position: "absolute", top: 0, left: "25%" }}
							id="last-x"
						>
							Last
						</div>
					</div>
				</div>
			</div>
			<Stepper
				// blockOverlay
				overlayColor="rgba(0,0,100,0.3)"
				setControls={setControls}
				steps={Steps}
				context={{
					setCollapsible1,
				}}
			>
				<Stepper.CustomStyledPopup
					container={{
						backgroundColor: "magenta",
						color: "white",
					}}
				/>
				<Stepper.CustomStyledNav />
			</Stepper>
		</>
	)
}

const Steps = [
	{
		title: "Start",
		content: "Welcome to the right path demo.",
	},
	{
		title: "Area",
		content: "This step will target an area",
		placement: "bottom",
		target: {
			type: "area",
			topLeft: "#area2",
			bottomRight: "#area4",
		},
	},
	{
		type: "step",
		title: "Custom Content",
		content: "",
		placement: "left",
		async onAfterEnter(props) {
			this.content =
				"Dynamically create content in onAfterEnter: " + Date.now().toString()
		},
	},
	{
		type: "step",
		title: "Scroll Watch",
		content: "Scroll in the container and the popup will move.",
		target: "#last-x",
		scrollWatch: "#x-div",
		placement: "left",
	},
	{
		type: "step",
		custom_id: "movers",
		title: "Follow Movers",
		content: "Follow elements as they move.",
		target: "#side-moving",
		placement: "bottom",
		intervalWatch: true,
	},
	{
		type: "step",
		title: "Wait for state change",
		content: "Waits for content to appear before showing",
		target: "#div-content",
		onBeforeEnter: async (props) => {
			props.ctx.setCollapsible1(true)
			const el = await waitForElementToQuery("#div-content", 10000)
			if (!el) return false
			return true
		},
	},
] as TValidStepEntry<MYCtx>[]
