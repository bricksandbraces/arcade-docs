import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Fn as n,Kc as r,Pn as i,sl as a,t as o}from"./iframe-CWB_tZDO.js";import{n as s,t as c}from"./figmaDesign-D2IpkIki.js";var l,u,d,f,p,m,h,g,_,v;e((()=>{o(),l=t(r(),1),s(),u=a(),d={title:`Components/Header/HeaderLogo`,component:i,tags:[`autodocs`],argTypes:{size:{control:`radio`,options:n}},parameters:{design:c(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=5097-807`),layout:`centered`,docs:{description:{component:"Optional logo slot for the app header (20px wordmark height per Figma). `large` is 40px high and as wide as the logo, `small` is a 40x40 slot for the brand mark. Use standalone or pass children into `Header` via the optional `logo` prop."}}}},f=e=>`/arcade-docs/assets/${e}`,p=()=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`img`,{src:f(`logo_default-dark.svg`),alt:``,className:(0,l.default)(`h-[20px] w-auto max-w-full`,`dark:hidden`)}),(0,u.jsx)(`img`,{src:f(`logo_default-light.svg`),alt:``,className:(0,l.default)(`hidden h-[20px] w-auto max-w-full`,`dark:block`)})]}),m=()=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`img`,{src:f(`logo_small-dark.svg`),alt:``,className:(0,l.default)(`size-[20px]`,`dark:hidden`)}),(0,u.jsx)(`img`,{src:f(`logo_small-light.svg`),alt:``,className:(0,l.default)(`hidden size-[20px]`,`dark:block`)})]}),h={render:()=>(0,u.jsx)(i,{children:(0,u.jsx)(p,{})})},g={render:()=>(0,u.jsx)(i,{href:`#`,linkLabel:`Home`,children:(0,u.jsx)(p,{})})},_={render:()=>(0,u.jsx)(i,{size:`small`,href:`#`,linkLabel:`Home`,children:(0,u.jsx)(m,{})})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <HeaderLogo>
      <Wordmark />
    </HeaderLogo>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <HeaderLogo href="#" linkLabel="Home">
      <Wordmark />
    </HeaderLogo>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <HeaderLogo size="small" href="#" linkLabel="Home">
      <Mark />
    </HeaderLogo>
}`,..._.parameters?.docs?.source}}},v=[`Playground`,`AsLink`,`Small`]}))();export{g as AsLink,h as Playground,_ as Small,v as __namedExportsOrder,d as default};