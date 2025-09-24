import { Step } from "./Step"
import { TCBProps, TStepGroupState, TStepRaw } from "./step.types"

export class StepGroupState<Ctx> {
	private _first: Step<Ctx> | undefined
	private _last: Step<Ctx> | undefined

	private _nextState: StepGroupState<Ctx> | undefined
	private _prevState: StepGroupState<Ctx> | undefined

	private _raw: TStepGroupState<Ctx>

	constructor(raw: TStepGroupState<Ctx>) {
		this._raw = raw
	}

	get step_defaults(): Partial<Omit<TStepRaw<Ctx>, "type" | "custom_id">> {
		if (this._raw.step_defaults) {
			return { ...this._raw.step_defaults }
		} else {
			return {}
		}
	}

	async onBeforeEnterEach(props: TCBProps<Ctx>, step: Step<Ctx>) {
		if (this._raw.onBeforeEnterEach) {
			const result = await this._raw.onBeforeEnterEach.bind(step)(props)
			if (result === false) return false
		}
		return true
	}

	async onAfterEnterEach(props: TCBProps<Ctx>, step: Step<Ctx>) {
		if (this._raw.onAfterEnterEach) {
			await this._raw.onAfterEnterEach.bind(step)(props)
		}
	}

	async onBeforeExitEach(props: TCBProps<Ctx>, step: Step<Ctx>) {
		if (this._raw.onBeforeExitEach) {
			await this._raw.onBeforeExitEach.bind(step)(props)
		}
	}

	async onAfterExitEach(props: TCBProps<Ctx>, step: Step<Ctx>) {
		if (this._raw.onAfterExitEach) {
			await this._raw.onAfterExitEach.bind(step)(props)
		}
	}
}
