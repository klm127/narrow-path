import { PopperSpawner } from "./popper.spawner"
import { PopperPlacer } from "./popperPlacer"

const Popper = Object.assign(PopperSpawner, {
	Placer: PopperPlacer,
})

export default Popper
