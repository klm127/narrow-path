import { FixtureRouter } from "@/fixture/fixture.router"
import { createRoot } from "react-dom/client"

const dom_container = document.getElementById("root")

if (!dom_container) throw new Error("no root container")

createRoot(dom_container).render(FixtureRouter())
