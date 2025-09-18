import { ErrorBoundary } from "@/fixture/common/ErrorBoundary"
import { TestComponent } from "@/lib/testComponent"
import { Route, Switch } from "wouter"
import "./fixture.page.css"
import { PropsWithChildren } from "react"
import { Page_PortalTest } from "./pages/page.portal-test"
import { Page_OverlayTest } from "./pages/page.overlay-test"
import { Page_RightPathDefault } from "./pages/page.right-path"
import { Page_MyFloaterTest } from "./pages/pages.my-floater-test"
import { Page_PopperTest } from "./pages/page.popper-test"
import { Page_PopperWrap } from "./pages/page.popper-wrap-test"
import { Page_StepperTest } from "./pages/page.stepper-test"

const routes = {
	"/FloaterTest": Page_MyFloaterTest,
	"/PortalTest": Page_PortalTest,
	"/OverlayTest": Page_OverlayTest,
	"/RightPathDefault": Page_RightPathDefault,
	"/PopperTest": Page_PopperTest,
	"/PopperWrap": Page_PopperWrap,
	"/Stepper": Page_StepperTest,
}

export function FixtureRouter() {
	return (
		<ErrorBoundary>
			<Switch>
				{Object.entries(routes).map(([path, Component], index) => {
					return (
						<Route path={path} key={index}>
							<FixturePage>
								<Component />
							</FixturePage>
						</Route>
					)
				})}
				<Route path="/">
					<FixturePage />
				</Route>
			</Switch>
		</ErrorBoundary>
	)
}

export function FixturePage(props: PropsWithChildren) {
	return (
		<>
			<nav className="sidebar">
				{Object.entries(routes).map(([path, Component], index) => {
					return (
						<a href={path} key={index}>
							{path}
						</a>
					)
				})}
			</nav>
			<article className="content">{props.children}</article>
		</>
	)
}
