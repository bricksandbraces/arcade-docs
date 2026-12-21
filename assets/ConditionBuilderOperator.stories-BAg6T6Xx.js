import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Go as n,Ji as r,Wo as i,Yc as a,hs as o,mo as s,t as c,ul as l}from"./iframe-C4TtKlWl.js";import{n as u,t as d}from"./figmaDesign-D2IpkIki.js";var f,p,m,h,g,_;e((()=>{c(),s(),f=t(l(),1),u(),p=a(),m={title:`Components/ConditionBuilder/Operator`,component:r,tags:[`autodocs`],parameters:{design:d(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6385-1967`)},args:{label:`Operator`,options:[{value:`over`,label:`is over`,icon:n},{value:`under`,label:`is under`,icon:i},{value:`equals`,label:`equals`,icon:o}],value:`over`,disabled:!1}},h={render:e=>{let[t,n]=(0,f.useState)(e.value);return(0,p.jsx)(r,{...e,value:t,onChange:n})}},g={args:{disabled:!0,onChange:()=>{}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState(args.value);
    return <ConditionBuilderOperator {...args} value={value} onChange={setValue} />;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    onChange: () => {}
  }
}`,...g.parameters?.docs?.source}}},_=[`Playground`,`Disabled`]}))();export{g as Disabled,h as Playground,_ as __namedExportsOrder,m as default};