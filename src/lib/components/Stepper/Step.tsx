import { JSX } from "react"
import Target from "../Target"
import { TCBProps, TStepRaw } from "./step.types"
import { StepGroupState } from "./StepGroupState"

export class Step<Ctx> {
	private _next?: Step<Ctx>
	private _prev?: Step<Ctx>

	private _groupState: StepGroupState<Ctx>

	private _raw: TStepRaw<Ctx>
	private _index: number

	constructor(
		index: number,
		raw: TStepRaw<Ctx>,
		groupState: StepGroupState<Ctx>
	) {
		this._index = index
		this._raw = raw
		this._groupState = groupState
		this.Target = this.Target.bind(this)
		this.ScrollWatch = this.ScrollWatch.bind(this)
		this.IntervalWatch = this.IntervalWatch.bind(this)
	}

	/*
       Getters and Setters
    */

	get index() {
		return this._index
	}

	get next() {
		return this._next
	}
	set next(to: Step<Ctx> | undefined) {
		this._next = to
	}
	get prev() {
		return this._prev
	}
	set prev(to: Step<Ctx> | undefined) {
		this._prev = to
	}

	/*
        Lifecycle
    */
	async onBeforeEnter(props: TCBProps<Ctx>) {
		const result = await this._groupState.onBeforeEnterEach(props, this)
		if (result === false) return false
		if (this._raw.onBeforeEnter) {
			const result = await this._raw.onBeforeEnter(props)
			if (result === false) return false
		}
		return true
	}

	async onAfterEnter(props: TCBProps<Ctx>) {
		await this._groupState.onAfterEnterEach(props, this)
		if (this._raw.onAfterEnter) {
			await this._raw.onAfterEnter(props)
		}
	}
	async onBeforeExit(props: TCBProps<Ctx>) {
		await this._groupState.onBeforeExitEach(props, this)
		if (this._raw.onBeforeExit) {
			await this._raw.onBeforeExit(props)
		}
	}
	async onAfterExit(props: TCBProps<Ctx>) {
		await this._groupState.onAfterExitEach(props, this)
		if (this._raw.onAfterExit) {
			await this._raw.onAfterExit(props)
		}
	}

	ScrollWatch() {
		if (!this._raw.scrollWatch) {
			return null
		}
		if (Array.isArray(this._raw.scrollWatch)) {
			return (
				<>
					{this._raw.scrollWatch.map((v, i) => (
						<Target.ScrollWatch key={i}>{v}</Target.ScrollWatch>
					))}
				</>
			)
		} else {
			return <Target.ScrollWatch>{this._raw.scrollWatch}</Target.ScrollWatch>
		}
	}

	Target() {
		if (this._raw.target) {
			if (typeof this._raw.target === "string") {
				return <Target.Query>{this._raw.target}</Target.Query>
			} else {
				if (this._raw.target.type === "area") {
					return (
						<Target.CorneredArea>
							<Target.Query>{this._raw.target.topLeft}</Target.Query>
							<Target.Query>{this._raw.target.bottomRight}</Target.Query>
						</Target.CorneredArea>
					)
				}
			}
		}
		return null
	}

	IntervalWatch() {
		if (this._raw.intervalWatch) {
			if (this._raw.intervalWatch === true) {
				return <Target.TimedWatch />
			} else if (this._raw.intervalWatch > 0) {
				return <Target.TimedWatch interval={this._raw.intervalWatch} />
			}
		}
		return null
	}

	get has_interval() {
		return !!this._raw.intervalWatch
	}

	get target() {
		if (typeof this._raw.target === "object") {
			return { ...this._raw.target }
		} else {
			return this._raw.target
		}
	}
	get placement() {
		return this._raw.placement || "auto"
	}

	get allows_spotlight_clicks() {
		return !!this._raw.spotLightClicks
	}

	get unblocks_overlay() {
		return !!this._raw.unblockOverlay
	}

	get data() {
		return {
			type: this._raw.type || "step",
			title: this._raw.title,
			content: this._raw.content,
			custom_id: this._raw.custom_id,
			extra: this._raw.extra || {},
			placement: this._raw.placement || "auto",
			target: this._raw.target,
		}
	}

	_dbDetail() {
		return {
			index: this._index,
			title: this._raw.title,
			content: this._raw.content,
			custom_id: this._raw.custom_id,
			target: this._raw.target,
		}
	}
}
