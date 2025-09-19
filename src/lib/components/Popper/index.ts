import { PopperSpawner } from "./popper.spawner"
import { PopperPlacer } from "./popperPlacer"

/**
 * Wraps popper js. Internal.
 */
const Popper = Object.assign(PopperSpawner, {
	Placer: PopperPlacer,
})

export default Popper
