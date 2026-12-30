import{n as e}from"./chunk-jRWAZmH_.js";import{Cc as t,Dc as n,Oc as r,cl as i,kc as a,t as o}from"./iframe-BPSGOnV8.js";import{n as s,t as c}from"./figmaDesign-D2IpkIki.js";var l,u,d,f,p,m,h,g,_,v;e((()=>{o(),s(),l=i(),{expect:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/Tooltip`,component:n,tags:[`autodocs`],argTypes:{type:{control:`inline-radio`,options:a},placement:{control:`inline-radio`,options:r},highContrast:{control:`boolean`}},parameters:{design:c(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=2445-49655&m=dev`),docs:{description:{component:`Floating label shown on hover or focus, explaining an icon or abbreviated control. Use for short clarifying text only.`}}}},m={args:{type:`default`,content:`Tooltip`,placement:`top`,open:!0,children:(0,l.jsx)(`div`,{className:`size-64 border border-amber-400`})},decorators:[e=>(0,l.jsx)(`div`,{className:`flex h-[256px] items-center justify-center`,children:(0,l.jsx)(e,{})})]},h={parameters:{controls:{disable:!0},docs:{description:{story:`Toggletip mode: the tooltip opens and closes on click (or Enter/Space on a focusable trigger) instead of hover/focus. Outside press and Escape close it - use for info triggers that must also work on touch devices.`}}},render:()=>(0,l.jsx)(`div`,{className:`flex h-[256px] items-center justify-center`,children:(0,l.jsx)(n,{type:`container`,title:`Price breakdown`,content:`Click the trigger again, press Escape or click outside to close this toggletip.`,placement:`top`,openOnClick:!0,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Toggle tooltip`,onClick:()=>{}})})})},g={parameters:{controls:{disable:!0},docs:{description:{story:`A click cancels a pending open, but moving the pointer on the trigger afterwards starts the open delay again - a navigation link that was just clicked still explains itself without leaving and re-entering it.`}}},render:()=>(0,l.jsx)(`div`,{className:`flex h-[256px] items-center justify-center`,children:(0,l.jsx)(n,{content:`Studios`,placement:`right`,openDelayMs:300,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Navigate`,onClick:()=>{}})})}),play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=f(t.ownerDocument.body),i=e.getByRole(`button`,{name:`Navigate`});await n.click(i),await new Promise(e=>setTimeout(e,400)),await u(r.queryByRole(`tooltip`)).not.toBeInTheDocument();let a=i.getBoundingClientRect();await n.pointer({target:i,coords:{clientX:a.left+4,clientY:a.top+4}}),await d(()=>u(r.getByRole(`tooltip`)).toHaveTextContent(`Studios`),{timeout:1500}),await n.unhover(i),await u(r.queryByRole(`tooltip`)).not.toBeInTheDocument()}},_={parameters:{controls:{disable:!0}},render:()=>(0,l.jsxs)(`div`,{className:`space-y-container-48 mx-auto p-32 px-[250px]`,children:[(0,l.jsxs)(`div`,{className:`space-y-6`,children:[(0,l.jsxs)(`h3`,{className:`typography-headline-06 text-text`,children:[(0,l.jsx)(`code`,{children:`default`}),` Tooltips`]}),(0,l.jsxs)(`div`,{className:`space-y-32`,children:[(0,l.jsxs)(`div`,{className:`pt-container-48 flex justify-center gap-16`,children:[(0,l.jsx)(n,{content:`Tooltip`,placement:`top-start`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Top Start`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`top`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Top`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`top-end`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Top End`,onClick:()=>{}})})]}),(0,l.jsxs)(`div`,{className:`px-container-48 flex items-center justify-between`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-16`,children:[(0,l.jsx)(n,{content:`Tooltip`,placement:`left-start`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Left Start`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`left`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Left`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`left-end`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Left End`,onClick:()=>{}})})]}),(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-16`,children:[(0,l.jsx)(n,{content:`Tooltip`,placement:`right-start`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Right Start`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`right`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Right`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`right-end`,children:(0,l.jsx)(t,{kind:`primary`,size:`small`,label:`Right End`,onClick:()=>{}})})]})]}),(0,l.jsxs)(`div`,{className:`pb-container-48 flex justify-center gap-16`,children:[(0,l.jsx)(n,{content:`Tooltip`,placement:`bottom-start`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Bottom Start`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`bottom`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Bottom`,onClick:()=>{}})}),(0,l.jsx)(n,{content:`Tooltip`,placement:`bottom-end`,children:(0,l.jsx)(t,{className:`w-[150px]`,kind:`primary`,size:`small`,label:`Bottom End`,onClick:()=>{}})})]})]})]}),(0,l.jsxs)(`div`,{className:`space-y-6`,children:[(0,l.jsxs)(`h3`,{className:`typography-headline-06 text-text`,children:[(0,l.jsx)(`code`,{children:`container`}),` Tooltips`]}),(0,l.jsxs)(`div`,{className:`space-y-32`,children:[(0,l.jsxs)(`div`,{className:`pt-container-48 flex justify-center gap-16`,children:[(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`top-start`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Top Start`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`top`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Top`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`top-end`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Top End`,onClick:()=>{}})})]}),(0,l.jsxs)(`div`,{className:`px-container-48 flex items-center justify-between`,children:[(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-16`,children:[(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`left-start`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Left Start`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`left`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Left`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`left-end`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Left End`,onClick:()=>{}})})]}),(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-16`,children:[(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`right-start`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Right Start`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`right`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Right`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`right-end`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Right End`,onClick:()=>{}})})]})]}),(0,l.jsxs)(`div`,{className:`pb-container-48 flex justify-center gap-16`,children:[(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`bottom-start`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Bottom Start`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`bottom`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Bottom`,onClick:()=>{}})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat.`,placement:`bottom-end`,children:(0,l.jsx)(t,{kind:`secondary`,size:`small`,label:`Bottom End`,onClick:()=>{}})})]})]})]}),(0,l.jsxs)(`div`,{className:`space-y-6`,children:[(0,l.jsx)(`h3`,{className:`typography-headline-06 text-text`,children:`Regular surface`}),(0,l.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-32 pt-32`,children:[(0,l.jsx)(n,{content:`Tooltip`,placement:`top`,highContrast:!1,open:!0,children:(0,l.jsx)(`div`,{className:`size-64 border border-amber-400`})}),(0,l.jsx)(n,{type:`container`,title:`Tooltip`,content:`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,placement:`top`,highContrast:!1,open:!0,children:(0,l.jsx)(`div`,{className:`size-64 border border-amber-400`})})]})]})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    type: "default",
    content: "Tooltip",
    placement: "top",
    open: true,
    children: <div className="size-64 border border-amber-400"></div>
  },
  decorators: [Story => <div className="flex h-[256px] items-center justify-center">
        <Story />
      </div>]
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Toggletip mode: the tooltip opens and closes on click (or Enter/Space on a focusable trigger) instead of hover/focus. Outside press and Escape close it - use for info triggers that must also work on touch devices."
      }
    }
  },
  render: () => <div className="flex h-[256px] items-center justify-center">
      <Tooltip type="container" title="Price breakdown" content="Click the trigger again, press Escape or click outside to close this toggletip." placement="top" openOnClick>
        <Button kind="secondary" size="small" label="Toggle tooltip" onClick={() => {}} />
      </Tooltip>
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "A click cancels a pending open, but moving the pointer on the trigger afterwards starts the open delay again - a navigation link that was just clicked still explains itself without leaving and re-entering it."
      }
    }
  },
  render: () => <div className="flex h-[256px] items-center justify-center">
      <Tooltip content="Studios" placement="right" openDelayMs={300}>
        <Button kind="secondary" size="small" label="Navigate" onClick={() => {}} />
      </Tooltip>
    </div>,
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", {
      name: "Navigate"
    });
    await userEvent.click(trigger);
    await new Promise(resolve => setTimeout(resolve, 400));
    await expect(body.queryByRole("tooltip")).not.toBeInTheDocument();
    const box = trigger.getBoundingClientRect();
    await userEvent.pointer({
      target: trigger,
      coords: {
        clientX: box.left + 4,
        clientY: box.top + 4
      }
    });
    await waitFor(() => expect(body.getByRole("tooltip")).toHaveTextContent("Studios"), {
      timeout: 1500
    });
    await userEvent.unhover(trigger);
    await expect(body.queryByRole("tooltip")).not.toBeInTheDocument();
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="space-y-container-48 mx-auto p-32 px-[250px]">
      {/* Default Tooltips */}
      <div className="space-y-6">
        <h3 className="typography-headline-06 text-text">
          <code>default</code> Tooltips
        </h3>
        <div className="space-y-32">
          {/* Top placements */}
          <div className="pt-container-48 flex justify-center gap-16">
            <Tooltip content="Tooltip" placement="top-start">
              <Button className="w-[150px]" kind="primary" size="small" label="Top Start" onClick={() => {}} />
            </Tooltip>
            <Tooltip content="Tooltip" placement="top">
              <Button className="w-[150px]" kind="primary" size="small" label="Top" onClick={() => {}} />
            </Tooltip>
            <Tooltip content="Tooltip" placement="top-end">
              <Button className="w-[150px]" kind="primary" size="small" label="Top End" onClick={() => {}} />
            </Tooltip>
          </div>

          {/* Side placements */}
          <div className="px-container-48 flex items-center justify-between">
            <div className="flex flex-col items-center gap-16">
              <Tooltip content="Tooltip" placement="left-start">
                <Button kind="primary" size="small" label="Left Start" onClick={() => {}} />
              </Tooltip>
              <Tooltip content="Tooltip" placement="left">
                <Button kind="primary" size="small" label="Left" onClick={() => {}} />
              </Tooltip>
              <Tooltip content="Tooltip" placement="left-end">
                <Button kind="primary" size="small" label="Left End" onClick={() => {}} />
              </Tooltip>
            </div>
            <div className="flex flex-col items-center gap-16">
              <Tooltip content="Tooltip" placement="right-start">
                <Button kind="primary" size="small" label="Right Start" onClick={() => {}} />
              </Tooltip>
              <Tooltip content="Tooltip" placement="right">
                <Button kind="primary" size="small" label="Right" onClick={() => {}} />
              </Tooltip>
              <Tooltip content="Tooltip" placement="right-end">
                <Button kind="primary" size="small" label="Right End" onClick={() => {}} />
              </Tooltip>
            </div>
          </div>

          {/* Bottom placements */}
          <div className="pb-container-48 flex justify-center gap-16">
            <Tooltip content="Tooltip" placement="bottom-start">
              <Button className="w-[150px]" kind="primary" size="small" label="Bottom Start" onClick={() => {}} />
            </Tooltip>
            <Tooltip content="Tooltip" placement="bottom">
              <Button className="w-[150px]" kind="primary" size="small" label="Bottom" onClick={() => {}} />
            </Tooltip>
            <Tooltip content="Tooltip" placement="bottom-end">
              <Button className="w-[150px]" kind="primary" size="small" label="Bottom End" onClick={() => {}} />
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Container Tooltips */}
      <div className="space-y-6">
        <h3 className="typography-headline-06 text-text">
          <code>container</code> Tooltips
        </h3>
        <div className="space-y-32">
          {/* Top placements */}
          <div className="pt-container-48 flex justify-center gap-16">
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="top-start">
              <Button kind="secondary" size="small" label="Top Start" onClick={() => {}} />
            </Tooltip>
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="top">
              <Button kind="secondary" size="small" label="Top" onClick={() => {}} />
            </Tooltip>
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="top-end">
              <Button kind="secondary" size="small" label="Top End" onClick={() => {}} />
            </Tooltip>
          </div>

          {/* Side placements */}
          <div className="px-container-48 flex items-center justify-between">
            <div className="flex flex-col items-center gap-16">
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="left-start">
                <Button kind="secondary" size="small" label="Left Start" onClick={() => {}} />
              </Tooltip>
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="left">
                <Button kind="secondary" size="small" label="Left" onClick={() => {}} />
              </Tooltip>
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="left-end">
                <Button kind="secondary" size="small" label="Left End" onClick={() => {}} />
              </Tooltip>
            </div>
            <div className="flex flex-col items-center gap-16">
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="right-start">
                <Button kind="secondary" size="small" label="Right Start" onClick={() => {}} />
              </Tooltip>
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="right">
                <Button kind="secondary" size="small" label="Right" onClick={() => {}} />
              </Tooltip>
              <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="right-end">
                <Button kind="secondary" size="small" label="Right End" onClick={() => {}} />
              </Tooltip>
            </div>
          </div>

          {/* Bottom placements */}
          <div className="pb-container-48 flex justify-center gap-16">
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="bottom-start">
              <Button kind="secondary" size="small" label="Bottom Start" onClick={() => {}} />
            </Tooltip>
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="bottom">
              <Button kind="secondary" size="small" label="Bottom" onClick={() => {}} />
            </Tooltip>
            <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed purus ante, pretium nec tempus sit amet, mattis mattis quam. Morbi ultrices molestie elit, a hendrerit mi iaculis consequat." placement="bottom-end">
              <Button kind="secondary" size="small" label="Bottom End" onClick={() => {}} />
            </Tooltip>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="typography-headline-06 text-text">Regular surface</h3>
        <div className="flex flex-wrap items-center justify-center gap-32 pt-32">
          <Tooltip content="Tooltip" placement="top" highContrast={false} open>
            <div className="size-64 border border-amber-400" />
          </Tooltip>
          <Tooltip type="container" title="Tooltip" content="Lorem ipsum dolor sit amet, consectetur adipiscing elit." placement="top" highContrast={false} open>
            <div className="size-64 border border-amber-400" />
          </Tooltip>
        </div>
      </div>
    </div>
}`,..._.parameters?.docs?.source}}},v=[`Playground`,`OpenOnClick`,`ReopensAfterClick`,`Overview`]}))();export{h as OpenOnClick,_ as Overview,m as Playground,g as ReopensAfterClick,v as __namedExportsOrder,p as default};