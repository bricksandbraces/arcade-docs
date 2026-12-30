import{n as e}from"./chunk-jRWAZmH_.js";import{cl as t,t as n,wn as r}from"./iframe-BPSGOnV8.js";import{n as i,t as a}from"./figmaDesign-D2IpkIki.js";import{n as o,t as s}from"./figmaFrame-DZZSspsa.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;e((()=>{n(),i(),o(),c=t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/ProfilePreview`,component:r,tags:[`autodocs`],args:{name:`John Doe`,description:`M-0037`,actions:[{label:`Message`,onClick:u()},{label:`Profile`,href:`#profile`}]},parameters:{design:a(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6833-3`),docs:{description:{component:"Compact card that introduces a person before their full profile is opened: avatar tile, name, one line of description and a row of actions. An action with an `href` renders as a link."}}}},m={},h={description:`Coach`,actions:[{label:`Message`,onClick:u()},{label:`Schedule`,href:`#schedule`},{label:`Profile`,href:`#profile`}]},g={args:h},_={args:{image:(0,c.jsx)(`img`,{src:`/arcade-docs/assets/image-sample.png`,alt:``})}},v={args:{avatarColor:`cyan`}},y={args:{actions:[{label:`Profile`,href:`#profile`}]}},b={args:{actions:void 0}},x={args:{actions:[{label:`Message`,onClick:u(),disabled:!0},{label:`Profile`,href:`#profile`}]}},S={args:{actions:[{label:`Message`,onClick:u()},{label:`Profile`,href:`#profile`}]},play:async({args:e,canvasElement:t})=>{let n=f(t);await l(n.getByRole(`heading`,{name:`John Doe`})).toBeVisible(),await d.click(n.getByRole(`button`,{name:`Message`})),await l(e.actions?.[0].onClick).toHaveBeenCalledTimes(1),await l(n.getByRole(`link`,{name:`Profile`})).toHaveAttribute(`href`,`#profile`)}},C={parameters:{controls:{disable:!0}},render:e=>(0,c.jsx)(s,{node:`6833:69`,width:380,height:145,children:(0,c.jsx)(r,{...e})})},w={args:h,parameters:{controls:{disable:!0}},render:e=>(0,c.jsx)(s,{node:`6841:2272`,width:380,height:145,children:(0,c.jsx)(r,{...e})})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: coachArgs
}`,...g.parameters?.docs?.source},description:{story:"Three actions share the row equally, like the Figma variant `Kind=Coach`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    image: <img src={\`\${import.meta.env.BASE_URL}assets/image-sample.png\`} alt="" />
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    avatarColor: "cyan"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [{
      label: "Profile",
      href: "#profile"
    }]
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    actions: undefined
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [{
      label: "Message",
      onClick: fn(),
      disabled: true
    }, {
      label: "Profile",
      href: "#profile"
    }]
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [{
      label: "Message",
      onClick: fn()
    }, {
      label: "Profile",
      href: "#profile"
    }]
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      name: "John Doe"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Message"
    }));
    await expect(args.actions?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole("link", {
      name: "Profile"
    })).toHaveAttribute("href", "#profile");
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <FigmaFrame node="6833:69" width={380} height={145}>
      <ProfilePreview {...args} />
    </FigmaFrame>
}`,...C.parameters?.docs?.source},description:{story:"Mirrors the Figma variant `Kind=Member` 1:1 for `scripts/figma-pixel-diff.mjs`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: coachArgs,
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <FigmaFrame node="6841:2272" width={380} height={145}>
      <ProfilePreview {...args} />
    </FigmaFrame>
}`,...w.parameters?.docs?.source},description:{story:"Mirrors the Figma variant `Kind=Coach` 1:1 for `scripts/figma-pixel-diff.mjs`.",...w.parameters?.docs?.description}}},T=[`Playground`,`Coach`,`WithImage`,`AvatarColor`,`SingleAction`,`WithoutActions`,`DisabledAction`,`ActionSemantics`,`FigmaMember`,`FigmaCoach`]}))();export{S as ActionSemantics,v as AvatarColor,g as Coach,x as DisabledAction,w as FigmaCoach,C as FigmaMember,m as Playground,y as SingleAction,_ as WithImage,b as WithoutActions,T as __namedExportsOrder,p as default};