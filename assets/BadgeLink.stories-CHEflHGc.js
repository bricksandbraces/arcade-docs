import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Kc as n,Sl as r,oa as i,sa as a,sl as o,t as s}from"./iframe-CWB_tZDO.js";import{n as c,t as l}from"./figmaDesign-D2IpkIki.js";import{n as u,t as d}from"./surfaceStoryShell-B1ES5nil.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;e((()=>{s(),f=t(n(),1),r(),c(),u(),p=o(),{action:m}=__STORYBOOK_MODULE_ACTIONS__,{expect:h,fn:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/BadgeLink`,component:i,tags:[`autodocs`],parameters:{design:l(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6577-550`),docs:{description:{component:"A person as a clickable badge: the name followed by the avatar. Sits inside running text and comes in a size for every type step, with surface and avatar scaling along. The surface takes no part in the text flow: the name sits where plain text would, the line height stays untouched and the surface stays behind the text around it. Pass `href` to render a link, `onClick` alone renders a button."}}},decorators:[e=>(0,p.jsx)(`div`,{className:`p-2xlg`,children:(0,p.jsx)(e,{})})],argTypes:{label:{control:`text`},size:{control:`select`,options:a},disabled:{control:`boolean`},href:{control:`text`}}},v={"label-small":`typography-label-small`,label:`typography-label`,"body-small":`typography-body-small`,body:`typography-body`,"headline-04":`typography-headline-04`,"headline-03":`typography-headline-03`,"headline-02":`typography-headline-02`,"headline-01":`typography-headline-01`},y=(0,p.jsx)(`img`,{src:`/arcade-docs/assets/image-sample.png`,alt:``,className:`size-full object-cover`}),b={args:{label:`Emma`,size:`headline-03`,disabled:!1},render:e=>(0,p.jsx)(i,{...e,image:y,onClick:m(`onClick`)})},x={parameters:{controls:{disable:!0}},render:()=>(0,p.jsx)(`div`,{className:`gap-3xlg flex flex-col items-start`,children:[...a].reverse().map(e=>(0,p.jsxs)(`div`,{className:`gap-3xlg flex items-center`,children:[(0,p.jsx)(i,{label:`Emma`,size:e,image:y,onClick:m(`onClick`)}),(0,p.jsx)(i,{label:`Emma`,size:e,onClick:m(`onClick`)}),(0,p.jsx)(`span`,{className:`typography-label text-text-accent`,children:e})]},e))})},S={parameters:{controls:{disable:!0}},render:()=>(0,p.jsx)(`div`,{className:`gap-xlg flex flex-col items-start`,children:[`headline-03`,`body`,`label`].map(e=>(0,p.jsxs)(`p`,{className:(0,f.default)(v[e],`text-text`),children:[`Send this offer to`,` `,(0,p.jsx)(i,{label:`Emma`,size:e,image:y,href:`#emma`})]},e))})},C={parameters:{controls:{disable:!0}},render:()=>(0,p.jsx)(d,{children:()=>(0,p.jsxs)(`p`,{className:`typography-body text-text`,children:[`Send this offer to`,` `,(0,p.jsx)(i,{label:`Emma`,image:y,href:`#emma`})]})})},w={parameters:{controls:{disable:!0}},render:()=>(0,p.jsxs)(`div`,{className:`gap-3xlg flex items-center`,children:[(0,p.jsx)(i,{label:`Emma`,image:y,href:`#emma`,disabled:!0}),(0,p.jsx)(i,{label:`Emma`,onClick:m(`onClick`),disabled:!0})]})},T={args:{label:`Emma`,onClick:g()},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:`Emma`});await n.click(r),await h(e.onClick).toHaveBeenCalledOnce(),await n.tab(),await n.tab({shift:!0}),await h(r).toHaveFocus(),await n.keyboard(`{Enter}`),await n.keyboard(` `),await h(e.onClick).toHaveBeenCalledTimes(3)}},E={args:{label:`Emma`,href:`#emma`,onClick:g(e=>e.preventDefault())},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`link`,{name:`Emma`});await h(r).toHaveAttribute(`href`,`#emma`),await n.click(r),await h(e.onClick).toHaveBeenCalledOnce()}},D={args:{label:`Emma`,href:`#emma`,disabled:!0,onClick:g()},play:async({args:e,canvas:t,userEvent:n})=>{await h(t.queryByRole(`link`)).not.toBeInTheDocument();let r=t.getByRole(`button`,{name:`Emma`});await h(r).toBeDisabled(),await n.click(r),await n.tab(),await h(r).not.toHaveFocus(),await h(e.onClick).not.toHaveBeenCalled()}},O={parameters:{controls:{disable:!0}},render:()=>(0,p.jsxs)(`div`,{className:`gap-xlg flex flex-col items-start`,children:[(0,p.jsx)(`p`,{"data-testid":`plain`,className:`typography-body text-text`,children:`Send this offer to Emma`}),(0,p.jsxs)(`p`,{"data-testid":`with-badge`,className:`typography-body text-text`,children:[`Send this offer to `,(0,p.jsx)(i,{label:`Emma`,href:`#emma`})]})]}),play:async({canvas:e})=>{let t=e.getByTestId(`plain`),n=e.getByTestId(`with-badge`);await h(n.getBoundingClientRect().height).toBe(t.getBoundingClientRect().height),await h(getComputedStyle(n).isolation).toBe(`isolate`),await h(getComputedStyle(t).isolation).toBe(`auto`)}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Emma",
    size: "headline-03",
    disabled: false
  },
  render: args => <BadgeLink {...args} image={sampleImage} onClick={action("onClick")} />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="gap-3xlg flex flex-col items-start">
      {[...BadgeLinkSizes].reverse().map(size => <div key={size} className="gap-3xlg flex items-center">
          <BadgeLink label="Emma" size={size} image={sampleImage} onClick={action("onClick")} />
          <BadgeLink label="Emma" size={size} onClick={action("onClick")} />
          <span className="typography-label text-text-accent">{size}</span>
        </div>)}
    </div>
}`,...x.parameters?.docs?.source},description:{story:`One size per type step. The avatar keeps its weight next to the label.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="gap-xlg flex flex-col items-start">
      {(["headline-03", "body", "label"] as const).map(size => <p key={size} className={cx(typographyClasses[size], "text-text")}>
          Send this offer to{" "}
          <BadgeLink label="Emma" size={size} image={sampleImage} href="#emma" />
        </p>)}
    </div>
}`,...S.parameters?.docs?.source},description:{story:`Inside a sentence the badge takes the type step of the text around it.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SurfaceStoryShell>
      {() => <p className="typography-body text-text">
          Send this offer to{" "}
          <BadgeLink label="Emma" image={sampleImage} href="#emma" />
        </p>}
    </SurfaceStoryShell>
}`,...C.parameters?.docs?.source},description:{story:`The translucent surface stays visible on the page, on cards and on floating panels.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="gap-3xlg flex items-center">
      <BadgeLink label="Emma" image={sampleImage} href="#emma" disabled />
      <BadgeLink label="Emma" onClick={action("onClick")} disabled />
    </div>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Emma",
    onClick: fn()
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const badge = canvas.getByRole("button", {
      name: "Emma"
    });
    await userEvent.click(badge);
    await expect(args.onClick).toHaveBeenCalledOnce();
    await userEvent.tab();
    await userEvent.tab({
      shift: true
    });
    await expect(badge).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  }
}`,...T.parameters?.docs?.source},description:{story:"Without `href` the badge is a button: it fires `onClick` on click and from the keyboard.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Emma",
    href: "#emma",
    // Keeps the test frame from navigating to the hash.
    onClick: fn(event => event.preventDefault())
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const badge = canvas.getByRole("link", {
      name: "Emma"
    });
    await expect(badge).toHaveAttribute("href", "#emma");
    await userEvent.click(badge);
    await expect(args.onClick).toHaveBeenCalledOnce();
  }
}`,...E.parameters?.docs?.source},description:{story:"With `href` the badge is a link named after the person, the avatar stays out of the name.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Emma",
    href: "#emma",
    disabled: true,
    onClick: fn()
  },
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    const badge = canvas.getByRole("button", {
      name: "Emma"
    });
    await expect(badge).toBeDisabled();
    await userEvent.click(badge);
    await userEvent.tab();
    await expect(badge).not.toHaveFocus();
    await expect(args.onClick).not.toHaveBeenCalled();
  }
}`,...D.parameters?.docs?.source},description:{story:`A disabled badge drops its link, cannot be focused and ignores clicks.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="gap-xlg flex flex-col items-start">
      <p data-testid="plain" className="typography-body text-text">
        Send this offer to Emma
      </p>
      <p data-testid="with-badge" className="typography-body text-text">
        Send this offer to <BadgeLink label="Emma" href="#emma" />
      </p>
    </div>,
  play: async ({
    canvas
  }) => {
    const plain = canvas.getByTestId("plain");
    const withBadge = canvas.getByTestId("with-badge");
    await expect(withBadge.getBoundingClientRect().height).toBe(plain.getBoundingClientRect().height);
    await expect(getComputedStyle(withBadge).isolation).toBe("isolate");
    await expect(getComputedStyle(plain).isolation).toBe("auto");
  }
}`,...O.parameters?.docs?.source},description:{story:`In running text the badge keeps the line height and its parent becomes a stacking context.`,...O.parameters?.docs?.description}}},k=[`Playground`,`Sizes`,`InText`,`Surfaces`,`Disabled`,`ClickInteraction`,`LinkInteraction`,`DisabledInteraction`,`InTextLayout`]}))();export{T as ClickInteraction,w as Disabled,D as DisabledInteraction,S as InText,O as InTextLayout,E as LinkInteraction,b as Playground,x as Sizes,C as Surfaces,k as __namedExportsOrder,_ as default};