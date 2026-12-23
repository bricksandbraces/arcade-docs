import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Mr as n,Sl as r,Yt as i,sl as a,t as o}from"./iframe-CWB_tZDO.js";import{n as s,t as c}from"./figmaDesign-D2IpkIki.js";import{n as l,t as u}from"./figmaFrame-CbHvnlky.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{o(),d=t(r(),1),s(),l(),f=a(),{expect:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=new Date(2026,11,10),g=new Date(2026,11,10),_=new Date(2026,11,11),v=new Date(2026,11,7),y=new Date(2026,11,8),b={title:`Components/DayInput`,component:i,tags:[`autodocs`],parameters:{design:c(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6749-209`),docs:{description:{component:'Row of day tiles for picking one day out of the coming week. The current day reads `Today`, the label defaults to the month and year of the selected day. Arrow keys move the selection like a radio group; the arrows next to the label, shown on hover, keyboard focus and always on touch screens, page by one week and select its first day. `variant="weekday"` shows only the weekday names of one week.'}}},args:{variant:`date`,days:7,hideLabel:!1,disabled:!1,today:h},argTypes:{today:{control:!1}},decorators:[e=>(0,f.jsx)(`div`,{className:`w-[512px] max-w-full`,children:(0,f.jsx)(e,{})})]},x={render:e=>{let[t,n]=(0,d.useState)(null);return(0,f.jsx)(i,{...e,value:t,onValueChange:n})}},S={args:{defaultStartDate:g,defaultValue:_}},C={args:{defaultStartDate:g,defaultValue:_,isDateDisabled:e=>e.getDay()===0}},w={args:{defaultStartDate:g,defaultValue:_,disabled:!0}},T={args:{defaultStartDate:g,label:`Class date`,days:5}},E={render:e=>(0,f.jsx)(n,{className:`p-lg`,children:(0,f.jsx)(i,{...e,defaultStartDate:g,defaultValue:_})})},D={args:{defaultStartDate:g},decorators:[e=>(0,f.jsx)(`div`,{className:`w-[327px] max-w-full`,"data-testid":`narrow`,children:(0,f.jsx)(e,{})})],play:async({canvas:e,userEvent:t})=>{let n=e.getByTestId(`narrow`).getBoundingClientRect(),r=async t=>{let r=e.getByRole(`radio`,{name:t});await m(()=>{let e=r.getBoundingClientRect();p(Math.round(e.width)).toBe(192),p(e.left).toBeGreaterThanOrEqual(n.left-1),p(e.right).toBeLessThanOrEqual(n.right+1)})};e.getByRole(`radio`,{name:/December 10/}).focus(),await t.keyboard(`{End}`),await r(/December 16/),await t.keyboard(`{Home}`),await r(/December 10/)}},O={parameters:{design:c(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6749-192`)},args:{variant:`weekday`,defaultStartDate:v,defaultValue:y}},k={args:{variant:`weekday`,label:`Repeats on`,defaultStartDate:v,defaultValue:y,isDateDisabled:e=>e.getDay()===0}},A={name:`Figma / Weekday`,render:()=>(0,f.jsx)(u,{node:`6749:192`,width:360,height:48,children:(0,f.jsx)(i,{variant:`weekday`,today:h,locale:`en-US`,defaultStartDate:v,defaultValue:y})})},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<Date | null>(null);
    return <DayInput {...args} value={value} onValueChange={setValue} />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    defaultStartDate: FIXED_START,
    defaultValue: FIXED_SELECTED
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    defaultStartDate: FIXED_START,
    defaultValue: FIXED_SELECTED,
    isDateDisabled: date => date.getDay() === 0
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    defaultStartDate: FIXED_START,
    defaultValue: FIXED_SELECTED,
    disabled: true
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    defaultStartDate: FIXED_START,
    label: "Class date",
    days: 5
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <Surface className="p-lg">
      <DayInput {...args} defaultStartDate={FIXED_START} defaultValue={FIXED_SELECTED} />
    </Surface>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    defaultStartDate: FIXED_START
  },
  decorators: [Story => <div className="w-[327px] max-w-full" data-testid="narrow">
        <Story />
      </div>],
  play: async ({
    canvas,
    userEvent
  }) => {
    const frame = canvas.getByTestId("narrow").getBoundingClientRect();
    const expectInView = async (name: RegExp) => {
      const day = canvas.getByRole("radio", {
        name
      });
      await waitFor(() => {
        const rect = day.getBoundingClientRect();
        expect(Math.round(rect.width)).toBe(192);
        expect(rect.left).toBeGreaterThanOrEqual(frame.left - 1);
        expect(rect.right).toBeLessThanOrEqual(frame.right + 1);
      });
    };
    canvas.getByRole("radio", {
      name: /December 10/
    }).focus();
    await userEvent.keyboard("{End}");
    await expectInView(/December 16/);
    await userEvent.keyboard("{Home}");
    await expectInView(/December 10/);
  }
}`,...D.parameters?.docs?.source},description:{story:`Narrower than the row: it scrolls sideways and keeps the picked day in view.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    design: figmaDesign("https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6749-192")
  },
  args: {
    variant: "weekday",
    defaultStartDate: FIXED_MONDAY,
    defaultValue: FIXED_TUESDAY
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "weekday",
    label: "Repeats on",
    defaultStartDate: FIXED_MONDAY,
    defaultValue: FIXED_TUESDAY,
    isDateDisabled: date => date.getDay() === 0
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Figma / Weekday",
  render: () => <FigmaFrame node="6749:192" width={360} height={48}>
      <DayInput variant="weekday" today={FIXED_TODAY} locale="en-US" defaultStartDate={FIXED_MONDAY} defaultValue={FIXED_TUESDAY} />
    </FigmaFrame>
}`,...A.parameters?.docs?.source}}},j=[`Playground`,`Selected`,`DisabledDays`,`Disabled`,`CustomLabel`,`OnCard`,`Narrow`,`Weekday`,`WeekdayWithLabel`,`FigmaWeekday`]}))();export{T as CustomLabel,w as Disabled,C as DisabledDays,A as FigmaWeekday,D as Narrow,E as OnCard,x as Playground,S as Selected,O as Weekday,k as WeekdayWithLabel,j as __namedExportsOrder,b as default};