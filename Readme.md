# Narrow-Path

Created after a difficult experience with React-Joyride. 

All praise to Jesus. Check on [The Narrow Path](https://www.thenarrowpath.com) for excellent bible resources. 


# Usage

See the fixtures for working tests.


```tsx

import { 
   createStepper, 
   useStepperControls, 
   TValidStepEntry, 
   TCustomComponentProps 
} from "narrow-path"

// provide any context you want to access from individual steps. In this case, the context will collapse or uncollapse an item relevant to the tutorial.
type MYCtx = {
	setCollapsible1: (to: boolean) => void
}

// This just gets a typed library for your components
const Stepper = createStepper<MyCtx>()

const MyCustomPopupComponent = GetCustomPopup()

const Steps = [
   {
      title: "Welcome",
      content: "To Narrow Path Tutorial",
      placement: "auto"
   },
   {
      title: "Target elements"
      content: "Target elements",
      target: "#el",
      async onAfterEnter(props) {
         props.ctx.setCollapsible1(true)
         await wait(500)
         this.content = "Something else..."
      }
   },
   {
      title: "Or several"
      target: {
         type: "area",
         topLeft: ".myEl[data-something]"
         bottomRight: "#orother"
      }
   },
] as TValidStepEntry<MyCtx>

export function MyApp() {

   // various app state...

   const Context = useMemo(()=> {
      return {
         setCollapsible1: someStatefulThing
      }
   }, [])

   // use these in your custom nav and popup components, or wherever else you need
   const [controls, setControls] = useStepperControls<MyCtx>()

   return  <>
      <h1 id="el">
         Some content
      </h1>
      <div>
         <button onClick={()=>controls.setRunning(true)}>Go!</button>
      </div>
      <Stepper 
         setControls={setControls}
         steps={Steps}
         blockOverlay
         disallowSpotlightClicks
      >
         <Stepper.CustomPopup>
            {MyCustomPopup}
         </Stepper.CustomPopup>
         <Stepper.CustomStyledArrow
            backgroundColor="black"
            border={"1px solid black"}
            boxSizing="border-box"
            width={20}
            height={20}
          />
			<Stepper.CustomStyledNav />

      </Stepper.CustomPopup>

   </Stepper>

}

function GetCustomPopup() {
   return (props: TCustomComponentProps<MyCtx>) => {
      return <MyCustomContainer>
         <MyCustomNav next={props.stepper.next} prev={props.stepper.prev} />
         <MyCustomContent title={props.data.title} content={props.data.content} />
      </MyCustomContainer>
   }
}
```