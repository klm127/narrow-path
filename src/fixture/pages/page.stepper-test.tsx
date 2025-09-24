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

			<div style={{ height: "400px", border: "1px dotted green" }}>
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
			<div style={{ position: "relative", height: "300px" }}>
				<div
					style={{
						position: "absolute",
						left: "30%",
						top: "50%",
						border: "1px solid gray",
						width: "400px",
						height: "300px",
					}}
					id="target-me"
				>
					Target Me!
				</div>
			</div>
			<button onClick={() => controls.goto("movers")}>Goto mover</button>
			<Stepper
				// blockOverlay
				overlayColor="rgba(0,0,100,0.3)"
				setControls={setControls}
				steps={Steps}
				context={{
					setCollapsible1,
				}}
				arrowPad={{
					w: 20,
					h: 20,
				}}
				popupOffset={[0, 20]}
				blockOverlay
				disallowSpotlightClicks
				spotLightPadding={10}
			>
				<Stepper.CustomStyledPopup
					container={{
						backgroundColor: "magenta",
						color: "white",
						border: "1px solid black",
					}}
				/>
				{/* <Stepper.CustomPopup>{StaticComponent}</Stepper.CustomPopup> */}
				<Stepper.CustomStyledArrow
					backgroundColor="black"
					border={"1px solid black"}
					boxSizing="border-box"
					width={20}
					height={20}
				></Stepper.CustomStyledArrow>
				<Stepper.CustomStyledNav />
			</Stepper>
		</>
	)
}

const StaticComponent = () => <div>static test</div>

const Steps = [
	{
		title: "Start",
		content: "Welcome to the right path demo.",
	},
	{
		title: "Placement Top",
		content: "Top End placement",
		target: "#target-me",
		placement: "top-end",
		spotLightClicks: true,
	},
	{
		title: "Placement Top",
		content: "Top start placement",
		target: "#target-me",
		placement: "top-start",
	},
	{
		title: "Placement Bottom",
		content: "Bottom placement",
		target: "#target-me",
		placement: "bottom",
	},
	{
		title: "Placement left",
		content: "left placement",
		target: "#target-me",
		placement: "left",
	},
	{
		title: "Left Start",
		target: "#target-me",
		placement: "left-start",
	},
	{
		title: "Left End",
		target: "#target-me",
		placement: "left-end",
	},
	{
		title: "Placement right",
		content: "right placement",
		target: "#target-me",
		placement: "right",
	},
	{
		title: "Right start",
		target: "#target-me",
		placement: "right-start",
	},
	{
		title: "Right end",
		target: "#target-me",
		placement: "right-end",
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
		type: "group-state",
		step_defaults: {
			placement: "top",
			title: "Title set by group state!",
		},
	},
	{
		type: "step",
		content: "Scroll in the container and the popup will move.",
		target: "#last-x",
		scrollWatch: "#x-div",
		unblockOverlay: true,
	},
	{
		type: "step",
		custom_id: "movers",
		content: "Follow elements as they move.",
		target: "#side-moving",
		intervalWatch: true,
	},
	{
		type: "step",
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
