import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Bo as n,Co as r,Ji as i,Jo as a,Lo as o,Sc as s,Sl as c,_a as l,ec as u,on as d,sl as f,t as p,ur as m}from"./iframe-B5WrvooZ.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{p(),r(),h=t(c(),1),g=f(),{expect:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=[{value:`general`,label:`General`,icon:n},{value:`organization`,label:`Organization`,icon:u},{value:`access`,label:`Access`,icon:o},{value:`branding`,label:`Branding`,icon:a}],x={general:`Account`,organization:`Organization`,access:`Access`,branding:`Branding`},S={component:d,title:`Components/SplitViewModal`,tags:[`autodocs`],args:{open:!1,title:`Settings`,items:b,defaultValue:`general`,searchable:!0},argTypes:{open:{control:{type:`boolean`}},loading:{control:{type:`boolean`}},busy:{control:{type:`boolean`}},searchable:{control:{type:`boolean`}},value:{control:{type:`select`},options:b.map(e=>e.value)}},parameters:{docs:{description:{component:"A dialog whose content is split into sections: a searchable sidebar lists them from `md` up, a tab strip below. The consumer renders the content of the current section as children and moves between sections through `value` / `onValueChange`. Set `loading` while a change saves: the close button gives way to a spinner until it is cleared. Set `busy` while the content is still being fetched: the whole dialog sits behind a centred loader."}}}},C=e=>{let[t,n]=(0,h.useState)(e.open),[r,a]=(0,h.useState)(e.value??e.defaultValue??``);return(0,h.useEffect)(()=>{n(e.open)},[e.open]),(0,h.useEffect)(()=>{e.value!==void 0&&a(e.value)},[e.value]),(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(s,{label:`Open settings`,onClick:()=>n(!0)}),(0,g.jsx)(d,{...e,open:t,onClose:()=>n(!1),value:r,onValueChange:e=>a(e),sectionTitle:x[r]??r,children:(0,g.jsxs)(`div`,{className:`gap-lg flex flex-col`,children:[(0,g.jsx)(i,{id:`${r}-name`,label:`Name`,placeholder:`Name`}),(0,g.jsx)(i,{id:`${r}-email`,label:`Email`,placeholder:`Email`})]})})]})},w={render:e=>(0,g.jsx)(C,{...e})},T={parameters:{a11y:{test:`todo`}},args:{open:!0},render:e=>(0,g.jsx)(C,{...e})},E={parameters:{a11y:{test:`todo`}},args:{open:!0,sectionSubtitle:`Subtitle or Description`},render:e=>(0,g.jsx)(C,{...e})},D={parameters:{a11y:{test:`todo`}},args:{open:!0,primaryButton:{label:`Save`,onClick:()=>{}},secondaryButton:{label:`Cancel`,onClick:()=>{}}},render:e=>(0,g.jsx)(C,{...e})},O={parameters:{a11y:{test:`todo`},docs:{description:{story:"`leadingSlot` fills the footer's leading side - left of the buttons from `md` up, above them below."}}},args:{open:!0,leadingSlot:(0,g.jsx)(l,{id:`split-view-apply-all`,label:`Apply to all studios`,hideLabel:!0,description:`Apply to all studios`}),primaryButton:{label:`Save`,onClick:()=>{}},secondaryButton:{label:`Cancel`,onClick:()=>{}}},render:e=>(0,g.jsx)(C,{...e})},k={parameters:{a11y:{test:`todo`},docs:{description:{story:"`bottomItems` pin rows to the bottom of the sidebar, apart from the sections - the design's `Bottom` slot. They select through `onValueChange` like a section and stay visible while the search filters the sections; below `md` they close the tab strip."}}},args:{open:!0,bottomItems:[{value:`manage`,label:`Manage sections`}]},render:e=>(0,g.jsx)(C,{...e}),play:async({canvasElement:e,userEvent:t})=>{let n=e.ownerDocument,r=await y(n.body).findByRole(`dialog`,{name:`Settings`});await t.type(y(r).getByRole(`searchbox`),`zzz`),await _(y(r).queryByRole(`button`,{name:`General`})).toBeNull();let i=y(r).getByRole(`button`,{name:`Manage sections`});await t.click(i),await v(()=>_(y(r).getByRole(`heading`,{name:`manage`})).toBeTruthy())}},A={parameters:{a11y:{test:`todo`}},args:{open:!0,loading:!0},render:e=>(0,g.jsx)(C,{...e})},j={parameters:{a11y:{test:`todo`}},args:{open:!0,busy:!0},render:e=>(0,g.jsx)(C,{...e}),play:async({canvasElement:e,userEvent:t})=>{let n=e.ownerDocument,r=await y(n.body).findByRole(`dialog`,{name:`Settings`});await v(()=>_(r.getAttribute(`aria-busy`)).toBe(`true`));for(let e=0;e<5;e+=1){await t.tab();let e=n.activeElement;await _(e?.closest(`[inert]`)??null).toBeNull(),await _(e?.matches(`input, button, a, [role='button'], [role='tab']`)).toBe(!1)}}},M=e=>(0,g.jsx)(d,{...e,onClose:()=>{},sectionTitle:x.general,children:(0,g.jsx)(`div`,{className:`gap-lg flex flex-col`,children:Array.from({length:12},(e,t)=>(0,g.jsx)(i,{id:`long-form-field-${t}`,label:`Field ${t+1}`,placeholder:`Field ${t+1}`},t))})}),N={parameters:{a11y:{test:`todo`},docs:{description:{story:`A field focused while partly under the sticky header or footer scrolls clear of it, so its focus ring is never cut off.`}}},args:{open:!0,primaryButton:{label:`Save`,onClick:()=>{}},secondaryButton:{label:`Cancel`,onClick:()=>{}}},render:e=>(0,g.jsx)(M,{...e}),play:async({canvasElement:e,userEvent:t})=>{let n=e.ownerDocument,[r]=await y(await y(n.body).findByRole(`dialog`,{name:`Settings`})).findAllByRole(`textbox`),i=r.closest(`.dialog-content`)?.parentElement;i&&(i.scrollTop=14),await t.click(r)}},P=e=>{let[t,n]=(0,h.useState)(0);return(0,g.jsx)(d,{...e,onClose:()=>{},sectionTitle:x.branding,children:(0,g.jsx)(`div`,{className:`-mx-xlg border-border px-sm border-b-component`,children:(0,g.jsx)(m,{size:`sm`,radius:`rounded`,indicatorWidth:`content`,items:[`General`,`Login`,`Floor`].map(e=>({id:e.toLowerCase(),label:e,content:null})),selectedIndex:t,onIndexChange:n})})})},F={parameters:{a11y:{test:`todo`},docs:{description:{story:`Tabs as the first row of a section: the focus ring stays whole below the header.`}}},args:{open:!0,defaultValue:`branding`},render:e=>(0,g.jsx)(P,{...e}),play:async({canvasElement:e,userEvent:t})=>{let n=e.ownerDocument,r=await y(await y(n.body).findByRole(`dialog`,{name:`Settings`})).findByRole(`tab`,{name:`General`});await t.click(r),await t.keyboard(`{ArrowRight}`),await v(()=>_(n.activeElement?.getAttribute(`role`)).toBe(`tab`))}},I={parameters:{a11y:{test:`todo`},viewport:{defaultViewport:`mobile1`}},args:{open:!0},render:e=>(0,g.jsx)(C,{...e})},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <Playground {...args} />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // Starts open, so axe sees floating-ui's focus guards and the aria-hidden
  // page behind the dialog (aria-hidden-focus) - a known finding of the modal
  // focus manager, not of this component. Downgraded like SidePanel does.
  parameters: {
    a11y: {
      test: "todo"
    }
  },
  args: {
    open: true
  },
  render: args => <Playground {...args} />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    }
  },
  args: {
    open: true,
    sectionSubtitle: "Subtitle or Description"
  },
  render: args => <Playground {...args} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    }
  },
  args: {
    open: true,
    primaryButton: {
      label: "Save",
      onClick: () => {}
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => {}
    }
  },
  render: args => <Playground {...args} />
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    },
    docs: {
      description: {
        story: "\`leadingSlot\` fills the footer's leading side - left of the buttons from \`md\` up, above them below."
      }
    }
  },
  args: {
    open: true,
    leadingSlot: <Checkbox id="split-view-apply-all" label="Apply to all studios" hideLabel description="Apply to all studios" />,
    primaryButton: {
      label: "Save",
      onClick: () => {}
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => {}
    }
  },
  render: args => <Playground {...args} />
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    },
    docs: {
      description: {
        story: "\`bottomItems\` pin rows to the bottom of the sidebar, apart from the sections - the design's \`Bottom\` slot. They select through \`onValueChange\` like a section and stay visible while the search filters the sections; below \`md\` they close the tab strip."
      }
    }
  },
  args: {
    open: true,
    bottomItems: [{
      value: "manage",
      label: "Manage sections"
    }]
  },
  render: args => <Playground {...args} />,
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const dialog = await within(doc.body).findByRole("dialog", {
      name: "Settings"
    });
    await userEvent.type(within(dialog).getByRole("searchbox"), "zzz");
    await expect(within(dialog).queryByRole("button", {
      name: "General"
    })).toBeNull();
    const manage = within(dialog).getByRole("button", {
      name: "Manage sections"
    });
    await userEvent.click(manage);
    await waitFor(() => expect(within(dialog).getByRole("heading", {
      name: "manage"
    })).toBeTruthy());
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    }
  },
  args: {
    open: true,
    loading: true
  },
  render: args => <Playground {...args} />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    }
  },
  args: {
    open: true,
    busy: true
  },
  render: args => <Playground {...args} />,
  // The dialog portals out of the canvas, so it is queried from the document.
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const dialog = await within(doc.body).findByRole("dialog", {
      name: "Settings"
    });
    await waitFor(() => expect(dialog.getAttribute("aria-busy")).toBe("true"));
    for (let press = 0; press < 5; press += 1) {
      await userEvent.tab();
      const active = doc.activeElement;
      await expect(active?.closest("[inert]") ?? null).toBeNull();
      await expect(active?.matches("input, button, a, [role='button'], [role='tab']")).toBe(false);
    }
  }
}`,...j.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    },
    docs: {
      description: {
        story: "A field focused while partly under the sticky header or footer scrolls clear of it, so its focus ring is never cut off."
      }
    }
  },
  args: {
    open: true,
    primaryButton: {
      label: "Save",
      onClick: () => {}
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => {}
    }
  },
  render: args => <LongForm {...args} />,
  // Geometry needs Tailwind, which the Vitest run lacks; Chromatic snapshots the result.
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const dialog = await within(doc.body).findByRole("dialog", {
      name: "Settings"
    });
    const [first] = await within(dialog).findAllByRole("textbox");
    const scroller = first.closest(".dialog-content")?.parentElement;
    if (scroller) scroller.scrollTop = 14;
    await userEvent.click(first);
  }
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    },
    docs: {
      description: {
        story: "Tabs as the first row of a section: the focus ring stays whole below the header."
      }
    }
  },
  args: {
    open: true,
    defaultValue: "branding"
  },
  render: args => <TabsFirst {...args} />,
  // Geometry needs Tailwind, which the Vitest run lacks; Chromatic snapshots the result.
  play: async ({
    canvasElement,
    userEvent
  }) => {
    const doc = canvasElement.ownerDocument;
    const dialog = await within(doc.body).findByRole("dialog", {
      name: "Settings"
    });
    const tab = await within(dialog).findByRole("tab", {
      name: "General"
    });
    await userEvent.click(tab);
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(doc.activeElement?.getAttribute("role")).toBe("tab"));
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: {
      test: "todo"
    },
    viewport: {
      defaultViewport: "mobile1"
    }
  },
  args: {
    open: true
  },
  render: args => <Playground {...args} />
}`,...I.parameters?.docs?.source}}},L=[`Default`,`Open`,`WithSubtitle`,`WithFooter`,`WithFooterSlot`,`WithBottomItems`,`Loading`,`Busy`,`FocusClearsStickyEdges`,`FocusRingOnFirstRow`,`Mobile`]}))();export{j as Busy,w as Default,N as FocusClearsStickyEdges,F as FocusRingOnFirstRow,A as Loading,I as Mobile,T as Open,k as WithBottomItems,D as WithFooter,O as WithFooterSlot,E as WithSubtitle,L as __namedExportsOrder,S as default};