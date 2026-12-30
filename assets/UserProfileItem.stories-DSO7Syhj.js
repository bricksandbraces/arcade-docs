import{n as e}from"./chunk-jRWAZmH_.js";import{Ts as t,Vo as n,Zo as r,cl as i,i as a,n as o,r as s,t as c,wo as l}from"./iframe-BPSGOnV8.js";import{n as u,t as d}from"./figmaDesign-D2IpkIki.js";var f,p,m,h,g,_,v,y,b,x;e((()=>{c(),l(),u(),f=i(),p={title:`Components/UserProfile/UserProfileItem`,component:o,tags:[`autodocs`],parameters:{design:d(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=4717-3860`),layout:`centered`},argTypes:{kind:{control:`inline-radio`,options:s},size:{control:`inline-radio`,options:a},label:{control:`text`},disabled:{control:`boolean`},toggle:{control:`boolean`},selected:{control:`boolean`},href:{control:`text`}},args:{kind:`default`,size:`medium`,label:`Item Title`,disabled:!1,toggle:!1,selected:!1},decorators:[e=>(0,f.jsx)(`div`,{role:`menu`,children:(0,f.jsx)(e,{})})]},m={args:{IconLeft:n}},h={args:{toggle:!0,selected:!0,label:`Dark mode`,IconLeft:r}},g={args:{label:`Open documentation`,href:`https://example.com`,IconLeft:t}},_=[`default`,`danger`],v=[`small`,`medium`,`large`],y=[{label:`enabled (hover / active / focus me)`,disabled:!1},{label:`disabled`,disabled:!0}],b={parameters:{layout:`padded`},render:()=>(0,f.jsx)(`div`,{className:`flex flex-col gap-32`,children:y.map(e=>(0,f.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,f.jsx)(`div`,{className:`typography-label text-text-accent uppercase`,children:e.label}),(0,f.jsx)(`div`,{className:`flex flex-wrap gap-16`,children:_.map(t=>v.map(r=>(0,f.jsxs)(`div`,{className:`flex w-48 flex-col gap-4`,children:[(0,f.jsxs)(`div`,{className:`typography-label text-text-tertiary`,children:[t,` / `,r]}),(0,f.jsx)(o,{kind:t,size:r,disabled:e.disabled,label:`Item Title`,IconLeft:n})]},`${t}-${r}`)))})]},e.label))})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    IconLeft: IconSettings
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    toggle: true,
    selected: true,
    label: "Dark mode",
    IconLeft: IconMoon
  }
}`,...h.parameters?.docs?.source},description:{story:`Toggle variant: the whole row is a checkable control
(\`role="menuitemcheckbox"\`) with a trailing presentational switch - used e.g.
for a "Dark mode" item in the account menu.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Open documentation",
    href: "https://example.com",
    IconLeft: IconExternalLink
  }
}`,...g.parameters?.docs?.source},description:{story:'Link variant: pass an `href` (optionally with a framework `linkComponent`\nsuch as `next/link`) to render the row as an anchor. Consumers get real link\nsemantics - prefetching, middle-/cmd-click and "open in new tab" - while\n`onClick` still fires. Omit `href` to keep a plain button.',...g.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "padded"
  },
  render: () => <div className="flex flex-col gap-32">
      {rows.map(row => <div key={row.label} className="flex flex-col gap-8">
          <div className="typography-label text-text-accent uppercase">
            {row.label}
          </div>
          <div className="flex flex-wrap gap-16">
            {kinds.map(kind => sizes.map(size => <div key={\`\${kind}-\${size}\`} className="flex w-48 flex-col gap-4">
                  <div className="typography-label text-text-tertiary">
                    {kind} / {size}
                  </div>
                  <UserProfileItem kind={kind} size={size} disabled={row.disabled} label="Item Title" IconLeft={IconSettings} />
                </div>))}
          </div>
        </div>)}
    </div>
}`,...b.parameters?.docs?.source}}},x=[`Playground`,`WithToggle`,`AsLink`,`Overview`]}))();export{g as AsLink,b as Overview,m as Playground,h as WithToggle,x as __namedExportsOrder,p as default};