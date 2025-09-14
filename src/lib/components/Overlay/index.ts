import { Overlay as OverlayBase } from "./Overlay"
import { OverlayCutoutTarget } from "./OverlayCutoutTarget"
import { OverlayScrollWatch } from "./OverlayScrollWatch"

const Overlay = Object.assign(OverlayBase, {
	CutoutTarget: OverlayCutoutTarget,
	ScrollWatch: OverlayScrollWatch,
})

export default Overlay
