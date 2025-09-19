import React, { PropsWithChildren } from "react"

export class ErrorBoundary extends React.Component<
	PropsWithChildren,
	{ hasError: boolean }
> {
	constructor(props: any) {
		super(props)
		this.state = { hasError: false }
	}

	static getDerivedStateFromError(error: any) {
		return { hasError: true }
	}
	componentDidCatch(error: any, errorInfo: any) {
		console.error(error, errorInfo)
	}
	render() {
		if (this.state.hasError) {
			return <h1>Something went wrong.</h1>
		}
		return this.props.children
	}
}
