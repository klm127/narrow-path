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
	private _data: any
	private _setter: StepSetter<Ctx>

	constructor(
		index: number,
		raw: TStepRaw<Ctx>,
		groupState: StepGroupState<Ctx>
	) {
		this._index = index
		this._raw = raw
		this._groupState = groupState

		const group_defaults = this._groupState.step_defaults

		/*
			Assign any defaults that may be present from the group state to the step, if not already defined on the step.
		*/

		for (let k of Object.keys(group_defaults)) {
			const skey = k as keyof StepGroupState<Ctx>["step_defaults"]
			if (skey === "extra") continue
			const def_val = this._groupState.step_defaults[skey]
			const cur_val = this._raw[skey]
			if (cur_val === undefined && def_val !== undefined) {
				;(this._raw as any)[skey] = def_val
			}
		}

		/*
		   Merge any extra data from the group state into the step, with step data taking precedence.
		*/

		if (group_defaults.extra) {
			if (this._raw.extra) {
				;(this._raw as any).extra = {
					...group_defaults.extra,
					...this._raw.extra,
				}
			} else {
				this._raw.extra = { ...group_defaults.extra }
			}
		}
		this._setter = new StepSetter<Ctx>(raw)
		if (raw.onBeforeEnter) {
			raw.onBeforeEnter = raw.onBeforeEnter.bind(this._setter)
		}
		if (raw.onAfterEnter) {
			raw.onAfterEnter = raw.onAfterEnter.bind(this._setter)
		}
		if (raw.onBeforeExit) {
			raw.onBeforeExit = raw.onBeforeExit.bind(this._setter)
		}
		if (raw.onAfterExit) {
			raw.onAfterExit = raw.onAfterExit.bind(this._setter)
		}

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

	get scroll_into_view_disabled() {
		return !!this._raw.disableScrollIntoView
	}

	get scroll_behavior() {
		return this._raw.scrollBehavior || "smooth"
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
						<Target.QueriedArea
							bottomRight={this._raw.target.bottomRight}
							topLeft={this._raw.target.topLeft}
						/>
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
		return (this._setter as any).getAll() as ReturnType<
			StepSetter<Ctx>["getAll"]
		>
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

export class StepSetter<Ctx> {
	private _data: Pick<
		TStepRaw<Ctx>,
		"title" | "content" | "custom_id" | "extra" | "placement" | "target"
	>

	constructor(raw: TStepRaw<Ctx>) {
		this._data = {
			title: raw.title,
			content: raw.content,
			custom_id: raw.custom_id,
			extra: raw.extra || {},
			placement: raw.placement || "auto",
			target: raw.target,
		}
	}

	set title(to: TStepRaw<Ctx>["title"]) {
		if (to !== this._data.title) this._data.title = to
		this._data = { ...this._data, title: to }
	}
	get title() {
		return this._data.title
	}
	set content(to: TStepRaw<Ctx>["content"]) {
		if (to !== this._data.content) this._data.content = to
		this._data = { ...this._data, content: to }
	}
	get content() {
		return this._data.content
	}
	set placement(to: TStepRaw<Ctx>["placement"]) {
		if (to !== this._data.placement) this._data.placement = to
		this._data = { ...this._data, placement: to }
	}
	get placement() {
		return this._data.placement
	}
	set extra(to: TStepRaw<Ctx>["extra"]) {
		if (to !== this._data.extra) this._data.extra = to
	}
	get extra() {
		return this._data.extra
	}
	get custom_id() {
		return this._data.custom_id
	}
	get target() {
		return this._data.target
	}
	set target(to: TStepRaw<Ctx>["target"]) {
		if (to !== this._data.target) this._data.target = to
		this._data = { ...this._data, target: to }
	}

	addExtra(to: Partial<TStepRaw<Ctx>["extra"]>) {
		this._data.extra = { ...this._data.extra, ...to }
		this._data = { ...this._data }
	}

	private getAll() {
		return this._data
	}
}
