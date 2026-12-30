import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Da as n,Ea as r,Et as i,Ji as a,Sc as o,Sl as s,Tt as c,sl as l,t as u}from"./iframe-B5WrvooZ.js";import{n as d,t as f}from"./surfaceStoryShell-CLcDxLLB.js";var p,m,h,g,_,v,y,b,x;e((()=>{d(),p=t(s(),1),u(),m=l(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/TimeInput`,component:c,tags:[`autodocs`],argTypes:{surface:{control:`inline-radio`,options:n},size:{control:`inline-radio`,options:i},disabled:{control:`boolean`},hideLabel:{control:`boolean`},min:{control:`number`},max:{control:`number`},step:{control:`number`},label:{control:`text`},helperText:{control:`text`},state:{control:`inline-radio`,options:r}},args:{surface:`default`,id:`playground-time-input`,label:`Duration`,size:`medium`,step:30,helperText:`Format mm:ss`},parameters:{docs:{description:{component:"Time input built on the same primitives as `NumberInput`. The value is a number of **seconds**; the field displays and parses `mm:ss` (or `h:mm:ss`). The +/- buttons and arrow keys step by `step` seconds (default 30). Use `trailingSlot` to add controls before the steppers (e.g. a colour picker)."}}}},_={render:e=>{let[t,n]=(0,p.useState)(e.value??90);return(0,m.jsx)(c,{...e,value:t,onValueChange:n})}},v={args:{id:`outside-time-input`,label:`Interval`},render:e=>{let[t,n]=(0,p.useState)(void 0);return(0,m.jsxs)(`div`,{className:`gap-md flex flex-col items-start`,children:[(0,m.jsx)(c,{...e,value:t,onValueChange:n}),(0,m.jsxs)(`div`,{className:`gap-md flex`,children:[(0,m.jsx)(o,{label:`Set 1:30`,onClick:()=>n(90)}),(0,m.jsx)(o,{label:`Reset`,onClick:()=>n(void 0)})]})]})},play:async({canvas:e,userEvent:t})=>{let n=e.getByLabelText(`Interval`),r=n=>t.click(e.getByRole(`button`,{name:n}));await r(`Set 1:30`),await h(n).toHaveValue(`1:30`),await r(`Reset`),await h(n).toHaveValue(``),await t.type(n,`2:`),await h(n).toHaveValue(`2:`),await t.type(n,`15`),await h(n).toHaveValue(`2:15`)}},y={parameters:{docs:{description:{story:`A message longer than the reserved line grows the message slot and pushes the next field down.`}}},args:{id:`long-error-time-input`,state:`error`,errorMessage:`Enter a duration between 0:30 and 59:30 in steps of 30 seconds.`},render:e=>{let[t,n]=(0,p.useState)(90);return(0,m.jsxs)(`div`,{className:`flex w-[240px] flex-col`,children:[(0,m.jsx)(c,{...e,value:t,onValueChange:n}),(0,m.jsx)(a,{id:`long-error-time-next`,label:`Next field`,placeholder:`Placeholder text...`})]})}},b={render:e=>(0,m.jsx)(f,{children:t=>(0,m.jsx)(c,{...e,surface:t})})},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<number | undefined>(args.value as number | undefined ?? 90);
    return <TimeInput {...args} value={value} onValueChange={setValue} />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    id: "outside-time-input",
    label: "Interval"
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<number | undefined>(undefined);
    return <div className="gap-md flex flex-col items-start">
        <TimeInput {...args} value={value} onValueChange={setValue} />
        <div className="gap-md flex">
          <Button label="Set 1:30" onClick={() => setValue(90)} />
          <Button label="Reset" onClick={() => setValue(undefined)} />
        </div>
      </div>;
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    const input = canvas.getByLabelText("Interval");
    const press = (name: string) => userEvent.click(canvas.getByRole("button", {
      name
    }));
    await press("Set 1:30");
    await expect(input).toHaveValue("1:30");
    await press("Reset");
    await expect(input).toHaveValue("");
    await userEvent.type(input, "2:");
    await expect(input).toHaveValue("2:");
    await userEvent.type(input, "15");
    await expect(input).toHaveValue("2:15");
  }
}`,...v.parameters?.docs?.source},description:{story:`The field follows a value set from outside and keeps half-typed input.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "A message longer than the reserved line grows the message slot and pushes the next field down."
      }
    }
  },
  args: {
    id: "long-error-time-input",
    state: "error",
    errorMessage: "Enter a duration between 0:30 and 59:30 in steps of 30 seconds."
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<number | undefined>(90);
    return <div className="flex w-[240px] flex-col">
        <TimeInput {...args} value={value} onValueChange={setValue} />
        <TextInput id="long-error-time-next" label="Next field" placeholder="Placeholder text..." />
      </div>;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <SurfaceStoryShell>
      {surface => <TimeInput {...args} surface={surface} />}
    </SurfaceStoryShell>
}`,...b.parameters?.docs?.source}}},x=[`Playground`,`ValueFromOutside`,`LongErrorMessage`,`Surfaces`]}))();export{y as LongErrorMessage,_ as Playground,b as Surfaces,v as ValueFromOutside,x as __namedExportsOrder,g as default};