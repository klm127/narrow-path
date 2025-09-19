import { useContext, useEffect } from "react"
import { StepperContext, TStepperContext } from "./stepper.context"
import Portal from "../Portal"

/** An internally used debug component to describe some stuff about the stepper.  */
export function StepperDebug<Ctx>() {
	const ctx = useContext(StepperContext) as TStepperContext<Ctx>

	return (
		<Portal>
			<div
				style={{
					position: "fixed",
					padding: 10,
					backgroundColor: "yellow",
					bottom: 10,
					right: 10,
					width: 400,
					fontFamily: "monospace",
				}}
			>
				<h3>Stepper Debug</h3>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 3fr",
					}}
				>
					<div>Running</div>

					<div>{ctx.running ? "Yes" : "No"}</div>
					<div>Waiting</div>
					<div>{ctx.waiting ? "Yes" : "No"}</div>
					<div>index</div>
					<div>{ctx.index}</div>
					<div>next index</div>
					<div>{ctx.activeStep.next?.index ?? "None"}</div>
					<div>prev index</div>
					<div>{ctx.activeStep.prev?.index ?? "None"}</div>
					<div>Active Step</div>
					<pre style={{ overflowX: "auto", pointerEvents: "all" }}>
						{JSON.stringify(ctx.activeStep._dbDetail(), undefined, 4)}
					</pre>
					<div>Commands</div>
					<div
						style={{
							display: "flex",
							flexDirection: "row",
							gap: 4,
							pointerEvents: "all",
						}}
					>
						<button onClick={() => ctx.next()}>next</button>
						<button onClick={() => ctx.prev()}>prev</button>
						<button onClick={() => ctx.restart()}>restart</button>
						<button onClick={() => ctx.reset()}>reset</button>
						<button onClick={() => ctx.setRunning(!ctx.running)}>
							{ctx.running ? "stop" : "start"}
						</button>
					</div>
					<div>Ctx</div>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 1fr 1fr",
							gap: 8,
							overflowX: "auto",
							pointerEvents: "all",
						}}
					>
						{ctxButtonsDisplay(ctx)}
					</div>
				</div>
			</div>
		</Portal>
	)
}

function ctxButtonsDisplay<Ctx>(ctx: TStepperContext<Ctx>) {
	const inner_ctx = ctx.ctx

	if (typeof inner_ctx !== "object") {
		return typeof inner_ctx
	}
	if (inner_ctx === null) {
		return "null"
	}

	return Object.entries(inner_ctx).map(([key, value]) => {
		return <CtxVal key={key} keyName={key} val={value} />
	})
}

function CtxVal(props: { keyName: string; val: any }) {
	switch (typeof props.val) {
		case "function":
			return (
				<>
					<span>{props.keyName}</span>
					<span>[Function]</span>
					<span>
						<button onClick={() => props.val()}>Call</button>
					</span>
				</>
			)
		case "object":
			return (
				<>
					<span>{props.keyName}</span>
					<span>[Object]</span>
					<span>
						<button onClick={() => console.log(props.val)}>console.log</button>
					</span>
				</>
			)
		default:
			return (
				<>
					<span>{props.keyName}</span>
					<span>{typeof props.val}</span>
					<span>{String(props.val)}</span>
				</>
			)
	}
}
