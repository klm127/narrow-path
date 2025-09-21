import { StepperBase } from "./StepperBase"
import { StepperDebug } from "./StepperDebug"
import { StepperNavCustom } from "./CustomComponents/StepperNavButtonsCustom"
import { StepperPopupContentCustom } from "./CustomComponents/StepperPopupContentCustom"
import { StepperNavButtonsStyledComponentFactory } from "./CustomComponents/StepperNavButtonsStyledComponentFactory"
import { StepperPopupContentStyledComponentFactory } from "./CustomComponents/StepperPopupContentStyledComponentFactory"
import { StepperArrowCustom } from "./CustomComponents/StepperArrowCustom"
import { StepperArrowCustomStyled } from "./CustomComponents/StepperArrowCustomStyled"

/**
 * Retrieve the right path stepper component. Pass your custom context type as the generic parameter. This context will be available in lifecycle methods.
 *
 * @example
 * ```tsx
 * import createStepper from "right-path"
 * import type { TValidStepEntry } from "right-path"
 *
 * type MyContext = {
 *    setCollapsibleItem: (to: boolean)=> void
 * }
 *
 * const Stepper = createStepper<MyContext>()
 *
 * const steps = [] as TValidStepEntry<MyContext>[]
 *
 * function MyApp() {
 *    //...
 *    return (
 *     {//...}
 *     <Stepper
 *         steps={steps}
 *         running={running}
 *         setRunning={setRunning}
 *         context={context}
 *     />
 *    )
 * }
 *
 * ```
 */
export default function createStepper<Ctx>() {
	return Object.assign(StepperBase<Ctx>, {
		CustomPopup: StepperPopupContentCustom<Ctx>,
		CustomNav: StepperNavCustom<Ctx>,
		CustomStyledPopup: StepperPopupContentStyledComponentFactory<Ctx>,
		CustomStyledNav: StepperNavButtonsStyledComponentFactory<Ctx>,
		_Debug: StepperDebug<Ctx>,
		CustomArrow: StepperArrowCustom,
		CustomStyledArrow: StepperArrowCustomStyled,
	}) as TStepper<Ctx>
}

/**
 * The stepper component. Use the sub-components to customize the popup content and navigation buttons. Pass the steps in as a prop. Utilize the lifecycle methods in each step to control behavior.
 *
 * @example
 * ```tsx
 * import createStepper from "right-path"
 *
 * type MyContext = {
 *   setCollapsible: (to: boolean) => void
 * }
 *
 * const Stepper = createStepper<MyContext>()
 *
 * function MyApp() {
 *   const [running, setRunning] = useState(false)
 *   const [collapsed, setCollapsed] = useState(false)
 *
 *   return (
 *     <>
 *       <h1 id="title">My App</h1>
 *       <button onClick={() => setRunning(true)}>
 *         Start Tutorial
 *       </button>
 *       {collapsed !== true ? <div id="inner-content">something else</div> : null}
 *
 *       <Stepper
 *         context={{ setCollapsible: setCollapsed }}
 *         running={running}
 *         setRunning={setRunning}
 *         steps={[
 *           {
 *             type: "step",
 *             title: "Welcome",
 *             content: "This is your first step! Centered on the page by default.",
 *             onAfterEnter: async ({ ctx }) => {
 *               ctx.setCollapsible(true)
 *             }
 *           },
 *           {
 *             type: "step",
 *             title: "Welcome",
 *             content: "Your before enter made sure the content was visible before showing this step.",
 *             target: "#inner-content",
 *             onBeforeEnter: async ({ ctx }) => {
 *               ctx.setCollapsible(false)
 *             }
 *           },
 *           {
 *             type: "step",
 *             title: "Button Demo",
 *             content: "Click this button to continue",
 *             target: "button"
 *           }
 *         ]}
 *       />
 *     </>
 *   )
 * }
 * ```
 */
type TStepper<Ctx> = typeof StepperBase<Ctx> & {
	/**
	 * Define a custom component for the stepper popup.
	 * @example
	 * ```tsx
	 * <Stepper>
	 *   <Stepper.CustomPopup>
	 *      {(props) => <div>{props.stepper.activeStep.title}</div>}
	 *   </Stepper.CustomPopup>
	 * </Stepper>
	 */
	CustomPopup: typeof StepperPopupContentCustom<Ctx>
	/**
	 * Define a custom component for the stepper navigation buttons.
	 * @example
	 * ```tsx
	 * <Stepper>
	 *   <Stepper.CustomNav>
	 * 	{(props) => (
	 *     return
	 * 	     <button
	 *          disabled={props.stepper.onLastStep}
	 *          onClick={props.stepper.next}>
	 *          Next Step
	 *       </button>
	 * 	)}
	 *   </Stepper.CustomNav>
	 * </Stepper>
	 */
	CustomNav: typeof StepperNavCustom<Ctx>

	/**
	 * Create a custom component for the stepper popup content using styled components or inline styles. For each prop, you can provide either a string (which will be used as the className), a CSSProperties object (which will be applied as inline styles), or a custom component function that receives the stepper context and props.
	 *
	 * @example
	 * <Stepper>
	 *  <Stepper.CustomStyledPopup
	 *    container={{backgroundColor: "lightblue"}}
	 *    title={(props)=><h3>{props.stepper.activeStep.title}</h3>}
	 *    nextButton="my-next-button-class"
	 *  />
	 * </Stepper>
	 */
	CustomStyledPopup: typeof StepperPopupContentStyledComponentFactory<Ctx>

	/**
	 * Create a custom component for the navbar content using styled components or inline styles. For each prop, you can provide either a string (which will be used as the className), a CSSProperties object (which will be applied as inline styles), or a custom component function that receives the stepper context and props.
	 *
	 * @example
	 * <Stepper>
	 *   <Stepper.CustomStyledNav
	 *      container={{ backgroundColor: "lightblue" }}
	 *      waiting={()=><CustomSpinner />}
	 *      restartButton={"my-restart-button-class"}
	 *   />
	 * </Stepper>
	 */
	CustomStyledNav: typeof StepperNavButtonsStyledComponentFactory<Ctx>

	/**
	 * Define a custom component for the stepper arrow that points to the target element.
	 */
	CustomArrow: typeof StepperArrowCustom

	/**
	 * Simplified arrow styling; set a size, border, and color; get a triangle arrow pointing to the target.
	 */
	CustomStyledArrow: typeof StepperArrowCustomStyled

	_Debug: typeof StepperDebug<Ctx>
}
