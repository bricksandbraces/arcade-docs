import{n as e}from"./chunk-jRWAZmH_.js";import{Co as t,Cs as n,Ms as r,No as i,Sl as a,So as o,Za as s,mc as c,sl as l,t as u}from"./iframe-CcZbdrl4.js";import{n as d,t as f}from"./figmaDesign-D2IpkIki.js";import{n as p,t as m}from"./figmaFrame-BYDb3VNI.js";var h,g,_,v,y,b,x,S;e((()=>{u(),t(),a(),d(),p(),h=l(),{action:g}=__STORYBOOK_MODULE_ACTIONS__,_={parameters:{design:f(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=5778-39560`),docs:{description:{component:"A main action next to a chevron that opens related actions. The chevron only reports its state - wire it to a `ContextMenu` or `Dropdown` through `onMenuClick` and `menuExpanded`."}}},title:`Components/SplitButton`,component:o,tags:[`autodocs`],argTypes:{kind:{control:`select`,options:[`primary`,`primary-subtle`,`secondary`,`tertiary`]},size:{control:`select`,options:[`small`,`medium`,`large`]},disabled:{control:`boolean`},loading:{control:`boolean`},menuExpanded:{control:`boolean`}}},v={args:{label:`Button`,menuLabel:`More actions`,IconLeft:c,kind:`primary`,size:`large`,onClick:g(`onClick`),onMenuClick:g(`onMenuClick`)}},y={parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(o,{label:`Save`,menuLabel:`More save options`,IconLeft:r,kind:`primary`,size:`large`,onClick:g(`onClick`),menu:(0,h.jsx)(s,{title:`More save options`,size:`medium`,placement:`bottom-end`,items:[{label:`Save as draft`,icon:n,onClick:g(`saveAsDraft`)},{label:`Save and close`,icon:r,onClick:g(`saveAndClose`)},{label:`Discard changes`,icon:i,danger:!0,showDivider:!0,onClick:g(`discard`)}]})})},b={parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(m,{node:`5778:39560`,width:164,height:48,children:(0,h.jsx)(o,{label:`Button`,menuLabel:`More actions`,IconLeft:c,kind:`primary`,size:`large`})})},x={parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(`div`,{className:`flex flex-col items-start gap-16`,children:[`primary`,`primary-subtle`,`secondary`,`tertiary`].map(e=>(0,h.jsxs)(`div`,{className:`flex flex-row items-center gap-12`,children:[[`small`,`medium`,`large`].map(t=>(0,h.jsx)(o,{label:`Button`,menuLabel:`More actions`,IconLeft:c,kind:e,size:t,onClick:g(`onClick`),onMenuClick:g(`onMenuClick`)},`${e}-${t}`)),(0,h.jsx)(o,{label:`Button`,menuLabel:`More actions`,IconLeft:c,kind:e,size:`large`,disabled:!0})]},e))})},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Button",
    menuLabel: "More actions",
    IconLeft: IconArrowLeft,
    kind: "primary",
    size: "large",
    onClick: action("onClick"),
    onMenuClick: action("onMenuClick")
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SplitButton label="Save" menuLabel="More save options" IconLeft={IconDeviceFloppy} kind="primary" size="large" onClick={action("onClick")} menu={<OverflowMenu title="More save options" size="medium" placement="bottom-end" items={[{
    label: "Save as draft",
    icon: IconFileText,
    onClick: action("saveAsDraft")
  }, {
    label: "Save and close",
    icon: IconDeviceFloppy,
    onClick: action("saveAndClose")
  }, {
    label: "Discard changes",
    icon: IconTrash,
    danger: true,
    showDivider: true,
    onClick: action("discard")
  }]} />} />
}`,...y.parameters?.docs?.source},description:{story:"The chevron opens an `OverflowMenu` aligned to its right edge, as the Frame pattern the ticket cites describes.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FigmaFrame node="5778:39560" width={164} height={48}>
      <SplitButton label="Button" menuLabel="More actions" IconLeft={IconArrowLeft} kind="primary" size="large" />
    </FigmaFrame>
}`,...b.parameters?.docs?.source},description:{story:"Mirrors the Figma component 1:1 for `scripts/figma-pixel-diff.mjs`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="flex flex-col items-start gap-16">
      {(["primary", "primary-subtle", "secondary", "tertiary"] as const).map(kind => <div key={kind} className="flex flex-row items-center gap-12">
            {(["small", "medium", "large"] as const).map(size => <SplitButton key={\`\${kind}-\${size}\`} label="Button" menuLabel="More actions" IconLeft={IconArrowLeft} kind={kind} size={size} onClick={action("onClick")} onMenuClick={action("onMenuClick")} />)}
            <SplitButton label="Button" menuLabel="More actions" IconLeft={IconArrowLeft} kind={kind} size="large" disabled />
          </div>)}
    </div>
}`,...x.parameters?.docs?.source}}},S=[`Playground`,`WithOverflowMenu`,`FigmaLargePrimary`,`Overview`]}))();export{b as FigmaLargePrimary,x as Overview,v as Playground,y as WithOverflowMenu,S as __namedExportsOrder,_ as default};