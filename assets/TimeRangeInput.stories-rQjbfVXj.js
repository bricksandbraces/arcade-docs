import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Ea as n,Et as r,Tt as i,ol as a,t as o,wa as s,xl as c}from"./iframe-D1G6KV8d.js";import{n as l,t as u}from"./figmaDesign-D2IpkIki.js";import{n as d,t as f}from"./surfaceStoryShell-RpKMw_vS.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{o(),p=t(c(),1),l(),d(),m=a(),{expect:h,fn:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/TimeRangeInput`,component:i,tags:[`autodocs`],argTypes:{size:{control:`inline-radio`,options:s},surface:{control:`inline-radio`,options:n},state:{control:`inline-radio`,options:r},step:{control:`number`},disabled:{control:`boolean`},hideLabel:{control:`boolean`},value:{control:!1},defaultValue:{control:`object`}},args:{id:`playground-time-range`,label:`Time`,size:`medium`,state:`default`,step:15,errorMessage:`The end is before the start.`,warningMessage:`This overlaps another class.`,helperText:``,disabled:!1,defaultValue:{start:`12:00`,end:`12:45`}},parameters:{design:u(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6711-744`),docs:{description:{component:"A start and an end time of day in one field. The value is `{ start, end }` as 24-hour `HH:mm` strings, `null` for an empty end. Digits are enough to type a time: the colon sets itself and a finished start hands over to the end. The arrow keys move a time by `step` minutes. The field is as wide as its content; pass a width through `className` to stretch it."}}}},b=e=>{let t=v(e);return{start:t.getByRole(`textbox`,{name:`Start time`}),end:t.getByRole(`textbox`,{name:`End time`})}},x={render:e=>(0,m.jsx)(i,{...e,value:void 0},JSON.stringify(e.defaultValue))},S={args:{id:`empty-time-range`,defaultValue:void 0}},C={args:{id:`controlled-time-range`},parameters:{controls:{disable:!0}},render:e=>{let[t,n]=(0,p.useState)({start:`09:00`,end:`10:30`});return(0,m.jsxs)(`div`,{className:`gap-sm flex flex-col`,children:[(0,m.jsx)(i,{...e,defaultValue:void 0,value:t,onChange:n,hideNotificationContainer:!0}),(0,m.jsx)(`span`,{className:`typography-label text-text-accent`,children:JSON.stringify(t)})]})}},w={parameters:{controls:{disable:!0}},render:e=>(0,m.jsx)(`div`,{className:`gap-x-xlg grid w-fit grid-cols-3`,children:[{name:`enabled`,defaultValue:void 0},{name:`filled`},{name:`error`,state:`error`},{name:`warning`,state:`warning`},{name:`helper`,helperText:`24-hour time`},{name:`disabled`,disabled:!0}].flatMap(t=>s.map(n=>(0,m.jsx)(i,{...e,...t,id:`overview-${t.name}-${n}`,label:`Label`,size:n},`${t.name}-${n}`)))})},T={render:e=>(0,m.jsx)(f,{children:t=>(0,m.jsx)(i,{...e,id:`surface-${t}-time-range`,surface:t})})},E={args:{id:`stretched-time-range`,className:`w-full`},render:e=>(0,m.jsx)(`div`,{className:`w-[240px]`,children:(0,m.jsx)(i,{...e})})},D={args:{id:`typing-time-range`,defaultValue:void 0,onChange:g()},play:async({args:e,canvasElement:t})=>{let{start:n,end:r}=b(t);await _.click(n),await _.keyboard(`1200`),await h(n).toHaveValue(`12:00`),await h(r).toHaveFocus(),await _.keyboard(`1245`),await h(r).toHaveValue(`12:45`),await h(e.onChange).toHaveBeenLastCalledWith({start:`12:00`,end:`12:45`})}},O={args:{id:`blur-time-range`,defaultValue:void 0,onChange:g(),onBlur:g()},play:async({args:e,canvasElement:t})=>{let{start:n,end:r}=b(t);await _.click(n),await _.keyboard(`9`),await _.tab(),await h(n).toHaveValue(`09:00`),await h(r).toHaveFocus(),await h(e.onBlur).not.toHaveBeenCalled(),await _.keyboard(`93`),await _.tab(),await h(r).toHaveValue(`09:30`),await h(e.onChange).toHaveBeenLastCalledWith({start:`09:00`,end:`09:30`}),await h(e.onBlur).toHaveBeenCalledTimes(1)}},k={args:{id:`keyboard-time-range`,onChange:g()},play:async({args:e,canvasElement:t})=>{let{start:n,end:r}=b(t);await _.click(n),await _.keyboard(`{ArrowUp}`),await h(n).toHaveValue(`12:15`),await _.keyboard(`{ArrowDown}{ArrowDown}`),await h(n).toHaveValue(`11:45`),await _.keyboard(`{End}{ArrowRight}`),await h(r).toHaveFocus(),await _.clear(r),await h(e.onChange).toHaveBeenLastCalledWith({start:`11:45`,end:null}),await _.keyboard(`{Backspace}`),await h(n).toHaveFocus()}},A={args:{id:`focus-time-range`},play:async({canvasElement:e})=>{let t=v(e),{start:n,end:r}=b(e),i=t.getByRole(`group`,{name:`Time`}),{left:a,right:o,top:s}=i.getBoundingClientRect();await _.pointer({keys:`[MouseLeft]`,target:i,coords:{clientX:o-2,clientY:s+2}}),await h(r).toHaveFocus(),await _.pointer({keys:`[MouseLeft]`,target:i,coords:{clientX:a+2,clientY:s+2}}),await h(n).toHaveFocus(),await _.click(t.getByText(`Time`)),await h(n).toHaveFocus()}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <TimeRangeInput key={JSON.stringify(args.defaultValue)} {...args} value={undefined} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    id: "empty-time-range",
    defaultValue: undefined
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    id: "controlled-time-range"
  },
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<TimeRangeInputValue>({
      start: "09:00",
      end: "10:30"
    });
    return <div className="gap-sm flex flex-col">
        <TimeRangeInput {...args} defaultValue={undefined} value={value} onChange={setValue} hideNotificationContainer />
        <span className="typography-label text-text-accent">
          {JSON.stringify(value)}
        </span>
      </div>;
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => {
    const rows = [{
      name: "enabled",
      defaultValue: undefined
    }, {
      name: "filled"
    }, {
      name: "error",
      state: "error"
    }, {
      name: "warning",
      state: "warning"
    }, {
      name: "helper",
      helperText: "24-hour time"
    }, {
      name: "disabled",
      disabled: true
    }] as const;
    return <div className="gap-x-xlg grid w-fit grid-cols-3">
        {rows.flatMap(row => InputSizes.map(size => <TimeRangeInput key={\`\${row.name}-\${size}\`} {...args} {...row} id={\`overview-\${row.name}-\${size}\`} label="Label" size={size} />))}
      </div>;
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <SurfaceStoryShell>
      {surface => <TimeRangeInput {...args} id={\`surface-\${surface}-time-range\`} surface={surface} />}
    </SurfaceStoryShell>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    id: "stretched-time-range",
    className: "w-full"
  },
  render: args => <div className="w-[240px]">
      <TimeRangeInput {...args} />
    </div>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    id: "typing-time-range",
    defaultValue: undefined,
    onChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const {
      start,
      end
    } = fields(canvasElement);
    await userEvent.click(start);
    await userEvent.keyboard("1200");
    await expect(start).toHaveValue("12:00");
    await expect(end).toHaveFocus();
    await userEvent.keyboard("1245");
    await expect(end).toHaveValue("12:45");
    await expect(args.onChange).toHaveBeenLastCalledWith({
      start: "12:00",
      end: "12:45"
    });
  }
}`,...D.parameters?.docs?.source},description:{story:`Digits are enough: the colon sets itself and a finished start moves on to the end.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    id: "blur-time-range",
    defaultValue: undefined,
    onChange: fn(),
    onBlur: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const {
      start,
      end
    } = fields(canvasElement);
    await userEvent.click(start);
    await userEvent.keyboard("9");
    await userEvent.tab();
    await expect(start).toHaveValue("09:00");
    await expect(end).toHaveFocus();
    await expect(args.onBlur).not.toHaveBeenCalled();
    await userEvent.keyboard("93");
    await userEvent.tab();
    await expect(end).toHaveValue("09:30");
    await expect(args.onChange).toHaveBeenLastCalledWith({
      start: "09:00",
      end: "09:30"
    });
    await expect(args.onBlur).toHaveBeenCalledTimes(1);
  }
}`,...O.parameters?.docs?.source},description:{story:`A time left half typed is filled up when focus leaves its end.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    id: "keyboard-time-range",
    onChange: fn()
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const {
      start,
      end
    } = fields(canvasElement);
    await userEvent.click(start);
    await userEvent.keyboard("{ArrowUp}");
    await expect(start).toHaveValue("12:15");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(start).toHaveValue("11:45");
    await userEvent.keyboard("{End}{ArrowRight}");
    await expect(end).toHaveFocus();
    await userEvent.clear(end);
    await expect(args.onChange).toHaveBeenLastCalledWith({
      start: "11:45",
      end: null
    });
    await userEvent.keyboard("{Backspace}");
    await expect(start).toHaveFocus();
  }
}`,...k.parameters?.docs?.source},description:{story:`The arrow keys step a time and move between the ends; Backspace in an empty end steps back.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    id: "focus-time-range"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const {
      start,
      end
    } = fields(canvasElement);
    const group = canvas.getByRole("group", {
      name: "Time"
    });
    const {
      left,
      right,
      top
    } = group.getBoundingClientRect();
    await userEvent.pointer({
      keys: "[MouseLeft]",
      target: group,
      coords: {
        clientX: right - 2,
        clientY: top + 2
      }
    });
    await expect(end).toHaveFocus();
    await userEvent.pointer({
      keys: "[MouseLeft]",
      target: group,
      coords: {
        clientX: left + 2,
        clientY: top + 2
      }
    });
    await expect(start).toHaveFocus();
    await userEvent.click(canvas.getByText("Time"));
    await expect(start).toHaveFocus();
  }
}`,...A.parameters?.docs?.source},description:{story:`A click on the frame or the arrow lands in the nearer end.`,...A.parameters?.docs?.description}}},j=[`Playground`,`Empty`,`Controlled`,`Overview`,`Surfaces`,`Stretched`,`TypingHandsOver`,`CompletesOnBlur`,`KeyboardNavigation`,`FocusForwarding`]}))();export{O as CompletesOnBlur,C as Controlled,S as Empty,A as FocusForwarding,k as KeyboardNavigation,w as Overview,x as Playground,E as Stretched,T as Surfaces,D as TypingHandsOver,j as __namedExportsOrder,y as default};