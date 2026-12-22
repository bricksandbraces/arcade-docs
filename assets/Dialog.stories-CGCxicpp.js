import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Cn as n,al as r,ao as i,bc as a,bl as o,ha as s,io as c,nr as l,oo as u,ro as d,so as f,t as p,wn as m}from"./iframe-DF8M7tSO.js";import{n as h,t as g}from"./figmaDesign-D2IpkIki.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;e((()=>{p(),_=t(o(),1),h(),v=r(),{expect:y,fireEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Dialog`,tags:[`autodocs`],args:{title:`Dialog Title`,subtitle:`Subtitle or Description`,primaryButton:{label:`Button`,onClick:()=>alert(`Primary action clicked`)},secondaryButton:{label:`Button`,onClick:()=>alert(`Secondary action clicked`)},onClose:()=>alert(`Dialog closed`),description:`Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.`,children:(0,v.jsx)(`div`,{className:`border-border-brand p-lg rounded-md border-[1px] border-dashed`,children:(0,v.jsx)(`span`,{className:`text-text-brand typography-body-small`,children:`Children`})})},parameters:{design:g(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=2414-9433`),docs:{description:{component:`Overlay surface (Modal or Sheet) for focused tasks that interrupt the main flow. Compose with DialogHeader, DialogBody and DialogFooter.`}}}},w={config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}},T=e=>async({args:t,canvas:n,canvasElement:r,userEvent:i})=>{await i.click(n.getByRole(`button`,{name:e})),await y(await S(r.ownerDocument.body).findByRole(`dialog`,{name:t.title})).toHaveAccessibleDescription(t.subtitle)},E={name:`DialogHeader`,render:e=>(0,v.jsx)(f,{title:e.title,subtitle:e.subtitle})},D={name:`DialogHeader with back button`,parameters:{design:g(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6134-2630`),docs:{description:{story:`The header of a later step in a multi-step dialog: a back button in front of the title, in both sizes.`}}},render:e=>(0,v.jsxs)(`div`,{className:`gap-lg flex flex-col`,children:[(0,v.jsx)(f,{title:e.title,subtitle:e.subtitle,backButton:{onBack:()=>{}},closeButton:{onClose:()=>{},ariaLabel:`Close dialog`}}),(0,v.jsx)(f,{size:`small`,title:`Account`,subtitle:`Subtitle or Description`,backButton:{onBack:()=>{}}})]})},O={name:`DialogHeader small`,parameters:{docs:{description:{story:`The compact header of a split view section, with and without a subtitle, and with the close button waiting on a save.`}}},render:()=>(0,v.jsxs)(`div`,{className:`gap-lg flex flex-col`,children:[(0,v.jsx)(f,{size:`small`,title:`Account`,subtitle:``}),(0,v.jsx)(f,{size:`small`,title:`Account`,subtitle:`Subtitle or Description`}),(0,v.jsx)(f,{size:`small`,title:`Account`,subtitle:``,closeButton:{onClose:()=>{},ariaLabel:`Close dialog`,loading:!0}})]})},k={name:`DialogBody`,render:e=>(0,v.jsx)(d,{description:e.description,children:e.children})},A={name:`DialogFooter`,render:e=>(0,v.jsx)(c,{primaryButton:e.primaryButton,secondaryButton:e.secondaryButton})},j={name:`DialogFooter with slot`,render:e=>(0,v.jsx)(c,{leadingSlot:(0,v.jsx)(s,{id:`dialog-footer-slot`,label:`Don't ask again`,hideLabel:!0,description:`Don't ask again`}),primaryButton:e.primaryButton,secondaryButton:e.secondaryButton})},M={parameters:{a11y:w},args:{layoutMode:`responsive`,open:!1},argTypes:{layoutMode:{control:{type:`inline-radio`},options:m},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open Modal`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),children:e.children})]})},play:T(`Open Modal`)},N={name:`Modal fixed width`,parameters:{docs:{description:{story:'Use `layoutMode="fixed"` for a compact dialog (fit-content height). Override width with `panelClassName` (e.g. `max-w-[420px]`).'}}},args:{layoutMode:`fixed`,open:!1,title:`Confirm action`,subtitle:``,description:`This uses the fixed width preset. Adjust with panelClassName if needed.`,primaryButton:{label:`Confirm`,onClick:()=>alert(`Confirmed`)},secondaryButton:{label:`Cancel`,onClick:()=>alert(`Cancelled`)},panelClassName:``,children:null},argTypes:{children:{table:{disable:!0}},layoutMode:{control:{type:`inline-radio`},options:m},panelClassName:{control:`text`,description:`Optional override, e.g. max-w-[420px]`},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open confirm modal`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),subtitle:e.subtitle??``,children:null})]})}},P={name:`Modal fullscreen`,parameters:{a11y:w,docs:{description:{story:'Use `layoutMode="fullscreen"` for a task that needs the whole viewport: the panel covers the screen at every breakpoint, without corner radius, border or shadow. Header, footer and the enter/exit motion stay the same.'}}},args:{layoutMode:`fullscreen`,open:!1},argTypes:{layoutMode:{control:{type:`inline-radio`},options:m},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open fullscreen modal`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),children:e.children})]})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`button`,{name:`Open fullscreen modal`}));let r=t.ownerDocument.defaultView,i=await S(t.ownerDocument.body).findByRole(`dialog`,{name:`Dialog Title`});await x(()=>{let e=i.getBoundingClientRect();y(Math.round(e.width)).toBe(r.innerWidth),y(Math.round(e.height)).toBe(r.innerHeight)});let a=r.getComputedStyle(i);await y(a.borderTopLeftRadius).toBe(`0px`),await y(a.boxShadow).toBe(`none`),await y(a.borderTopWidth).toBe(`0px`)}},F={name:`Modal centred footer`,parameters:{docs:{description:{story:'Use `footerAlign="center"` for an explainer dialog with a single confirm: the button sits centred.'}}},args:{layoutMode:`fixed`,open:!1,title:`What is an organization?`,subtitle:``,description:`An organization is the top level of your account. Your team, data and settings all live here, in one place.`,footerAlign:`center`,primaryButton:{label:`Okay`,onClick:()=>alert(`Okay`)},panelClassName:`md:max-w-[480px]!`,children:null},argTypes:{children:{table:{disable:!0}},footerAlign:{control:{type:`inline-radio`},options:i},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open explainer`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),subtitle:e.subtitle??``,children:null})]})}},I={name:`Modal step with back button`,parameters:{a11y:w,design:g(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6134-2630`),docs:{description:{story:"A later step of a multi-step dialog: `backButton` puts the back arrow in front of the title. Footer buttons follow the viewport by default; `buttonSize` pins one size."}}},args:{layoutMode:`fixed`,open:!1,title:`Pay 15,00 €`,subtitle:`Sophie Becker`,description:``,backButton:{onBack:()=>alert(`Back`)},primaryButton:{label:`Charge now`,onClick:()=>alert(`Charged`)},secondaryButton:{label:`Cancel`,onClick:()=>alert(`Cancelled`)},panelClassName:`md:max-w-[480px]!`,children:null},argTypes:{children:{table:{disable:!0}},buttonSize:{control:{type:`inline-radio`},options:u},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open step`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),subtitle:e.subtitle??``,children:null})]})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`button`,{name:`Open step`})),await y(S(await S(t.ownerDocument.body).findByRole(`dialog`)).getByRole(`button`,{name:/back/i})).toBeInTheDocument()}},L={name:`Modal with banner`,parameters:{a11y:w,design:g(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6616-1196`),docs:{description:{story:"`banner` shows a system `Notification` above the header, e.g. a warning the user confirms against. The close button moves into the banner."}}},args:{layoutMode:`fixed`,open:!1,banner:{state:`warning`,title:`Check-in closed at 07:15`},title:`Check in Carla Öztürk?`,subtitle:`Bootcamp started at 07:00.`,description:``,primaryButton:{label:`Check in anyway`,onClick:()=>alert(`Checked in`)},secondaryButton:{label:`Cancel`,onClick:()=>alert(`Cancelled`)},panelClassName:`md:max-w-[480px]!`,children:null},argTypes:{children:{table:{disable:!0}},open:{control:{type:`boolean`}}},render:e=>{let[t,r]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{r(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>r(!0),label:`Open check-in`}),(0,v.jsx)(n,{...e,open:t,onClose:()=>r(!1),subtitle:e.subtitle??``,children:null})]})},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`button`,{name:`Open check-in`}));let r=S(t.ownerDocument.body),i=await r.findByRole(`dialog`,{name:`Check in Carla Öztürk?`}),a=S(i).getByText(`Check-in closed at 07:15`).closest(`.dialog-banner`);await y(S(i).getAllByRole(`button`,{name:/close/i})).toHaveLength(1),await n.click(S(a).getByRole(`button`,{name:/close/i})),await x(()=>y(r.queryByRole(`dialog`)).not.toBeInTheDocument())}},R={name:`Sheet with banner`,parameters:{a11y:w,design:g(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6616-1278`)},args:{open:!1,banner:{state:`info`,title:`Changes apply from the next billing period`}},argTypes:{open:{control:{type:`boolean`}}},render:e=>{let[t,n]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{n(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>n(!0),label:`Open Sheet`}),(0,v.jsx)(l,{...e,open:t,onClose:()=>n(!1),children:e.children})]})}},z={parameters:{a11y:w},args:{open:!1,withGrabHandler:!0,stepless:!0},argTypes:{open:{control:{type:`boolean`}},withGrabHandler:{control:{type:`boolean`}},stepless:{control:{type:`boolean`}}},render:e=>{let[t,n]=(0,_.useState)(e.open||!1);return(0,_.useEffect)(()=>{n(e.open||!1)},[e.open]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(a,{onClick:()=>n(!0),label:`Open Sheet`}),(0,v.jsx)(l,{...e,open:t,onClose:()=>n(!1),children:e.children})]})},play:T(`Open Sheet`)},B=M,V={...M,name:`Modal keeps open after a drag onto the backdrop`,play:async({canvas:e,canvasElement:t,userEvent:n})=>{await n.click(e.getByRole(`button`,{name:`Open Modal`}));let r=S(t.ownerDocument.body),i=await r.findByRole(`dialog`,{name:`Dialog Title`}),a=i.parentElement;await b.pointerDown(S(i).getByText(`Children`)),await b.click(a),await y(i).toBeInTheDocument(),await b.pointerDown(a),await b.click(a),await x(()=>y(r.queryByRole(`dialog`,{name:`Dialog Title`})).not.toBeInTheDocument())}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "DialogHeader",
  render: (args: any) => {
    return <DialogHeader title={args.title} subtitle={args.subtitle} />;
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "DialogHeader with back button",
  parameters: {
    design: figmaDesign("https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6134-2630"),
    docs: {
      description: {
        story: "The header of a later step in a multi-step dialog: a back button in front of the title, in both sizes."
      }
    }
  },
  render: (args: any) => <div className="gap-lg flex flex-col">
      <DialogHeader title={args.title} subtitle={args.subtitle} backButton={{
      onBack: () => {}
    }} closeButton={{
      onClose: () => {},
      ariaLabel: "Close dialog"
    }} />
      <DialogHeader size="small" title="Account" subtitle="Subtitle or Description" backButton={{
      onBack: () => {}
    }} />
    </div>
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "DialogHeader small",
  parameters: {
    docs: {
      description: {
        story: "The compact header of a split view section, with and without a subtitle, and with the close button waiting on a save."
      }
    }
  },
  render: () => <div className="gap-lg flex flex-col">
      <DialogHeader size="small" title="Account" subtitle="" />
      <DialogHeader size="small" title="Account" subtitle="Subtitle or Description" />
      <DialogHeader size="small" title="Account" subtitle="" closeButton={{
      onClose: () => {},
      ariaLabel: "Close dialog",
      loading: true
    }} />
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "DialogBody",
  render: (args: any) => {
    return <DialogBody description={args.description}>{args.children}</DialogBody>;
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "DialogFooter",
  render: (args: any) => {
    return <DialogFooter primaryButton={args.primaryButton} secondaryButton={args.secondaryButton} />;
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "DialogFooter with slot",
  render: (args: any) => <DialogFooter leadingSlot={<Checkbox id="dialog-footer-slot" label="Don't ask again" hideLabel description="Don't ask again" />} primaryButton={args.primaryButton} secondaryButton={args.secondaryButton} />
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: openDialogA11y
  },
  args: {
    layoutMode: "responsive",
    open: false
  },
  argTypes: {
    layoutMode: {
      control: {
        type: "inline-radio"
      },
      options: ModalLayoutModes
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open Modal" />
        <DialogModal {...args as ModalProps} open={open} onClose={() => setOpen(false)}>
          {args.children}
        </DialogModal>
      </>;
  },
  play: expectDialogNamedByTitle("Open Modal")
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Modal fixed width",
  parameters: {
    docs: {
      description: {
        story: 'Use \`layoutMode="fixed"\` for a compact dialog (fit-content height). Override width with \`panelClassName\` (e.g. \`max-w-[420px]\`).'
      }
    }
  },
  args: {
    layoutMode: "fixed",
    open: false,
    title: "Confirm action",
    subtitle: "",
    description: "This uses the fixed width preset. Adjust with panelClassName if needed.",
    primaryButton: {
      label: "Confirm",
      onClick: () => alert("Confirmed")
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => alert("Cancelled")
    },
    panelClassName: "",
    children: null
  },
  argTypes: {
    children: {
      table: {
        disable: true
      }
    },
    layoutMode: {
      control: {
        type: "inline-radio"
      },
      options: ModalLayoutModes
    },
    panelClassName: {
      control: "text",
      description: "Optional override, e.g. max-w-[420px]"
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open confirm modal" />
        <DialogModal {...args} open={open} onClose={() => setOpen(false)} subtitle={args.subtitle ?? ""} children={null} />
      </>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Modal fullscreen",
  parameters: {
    a11y: openDialogA11y,
    docs: {
      description: {
        story: 'Use \`layoutMode="fullscreen"\` for a task that needs the whole viewport: the panel covers the screen at every breakpoint, without corner radius, border or shadow. Header, footer and the enter/exit motion stay the same.'
      }
    }
  },
  args: {
    layoutMode: "fullscreen",
    open: false
  },
  argTypes: {
    layoutMode: {
      control: {
        type: "inline-radio"
      },
      options: ModalLayoutModes
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open fullscreen modal" />
        <DialogModal {...args} open={open} onClose={() => setOpen(false)}>
          {args.children}
        </DialogModal>
      </>;
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Open fullscreen modal"
    }));
    const view = canvasElement.ownerDocument.defaultView!;
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog", {
      name: "Dialog Title"
    });
    // The enter animation scales the panel up to its final size.
    await waitFor(() => {
      const rect = dialog.getBoundingClientRect();
      expect(Math.round(rect.width)).toBe(view.innerWidth);
      expect(Math.round(rect.height)).toBe(view.innerHeight);
    });
    const style = view.getComputedStyle(dialog);
    await expect(style.borderTopLeftRadius).toBe("0px");
    await expect(style.boxShadow).toBe("none");
    await expect(style.borderTopWidth).toBe("0px");
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Modal centred footer",
  parameters: {
    docs: {
      description: {
        story: 'Use \`footerAlign="center"\` for an explainer dialog with a single confirm: the button sits centred.'
      }
    }
  },
  args: {
    layoutMode: "fixed",
    open: false,
    title: "What is an organization?",
    subtitle: "",
    description: "An organization is the top level of your account. Your team, data and settings all live here, in one place.",
    footerAlign: "center",
    primaryButton: {
      label: "Okay",
      onClick: () => alert("Okay")
    },
    panelClassName: "md:max-w-[480px]!",
    children: null
  },
  argTypes: {
    children: {
      table: {
        disable: true
      }
    },
    footerAlign: {
      control: {
        type: "inline-radio"
      },
      options: DialogFooterAlignments
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open explainer" />
        <DialogModal {...args} open={open} onClose={() => setOpen(false)} subtitle={args.subtitle ?? ""} children={null} />
      </>;
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Modal step with back button",
  parameters: {
    a11y: openDialogA11y,
    design: figmaDesign("https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6134-2630"),
    docs: {
      description: {
        story: "A later step of a multi-step dialog: \`backButton\` puts the back arrow in front of the title. Footer buttons follow the viewport by default; \`buttonSize\` pins one size."
      }
    }
  },
  args: {
    layoutMode: "fixed",
    open: false,
    title: "Pay 15,00 €",
    subtitle: "Sophie Becker",
    description: "",
    backButton: {
      onBack: () => alert("Back")
    },
    primaryButton: {
      label: "Charge now",
      onClick: () => alert("Charged")
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => alert("Cancelled")
    },
    panelClassName: "md:max-w-[480px]!",
    children: null
  },
  argTypes: {
    children: {
      table: {
        disable: true
      }
    },
    buttonSize: {
      control: {
        type: "inline-radio"
      },
      options: DialogFooterButtonSizes
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open step" />
        <DialogModal {...args} open={open} onClose={() => setOpen(false)} subtitle={args.subtitle ?? ""} children={null} />
      </>;
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Open step"
    }));
    const dialog = await within(canvasElement.ownerDocument.body).findByRole("dialog");
    await expect(within(dialog).getByRole("button", {
      name: /back/i
    })).toBeInTheDocument();
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "Modal with banner",
  parameters: {
    a11y: openDialogA11y,
    design: figmaDesign("https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6616-1196"),
    docs: {
      description: {
        story: "\`banner\` shows a system \`Notification\` above the header, e.g. a warning the user confirms against. The close button moves into the banner."
      }
    }
  },
  args: {
    layoutMode: "fixed",
    open: false,
    banner: {
      state: "warning",
      title: "Check-in closed at 07:15"
    },
    title: "Check in Carla Öztürk?",
    subtitle: "Bootcamp started at 07:00.",
    description: "",
    primaryButton: {
      label: "Check in anyway",
      onClick: () => alert("Checked in")
    },
    secondaryButton: {
      label: "Cancel",
      onClick: () => alert("Cancelled")
    },
    panelClassName: "md:max-w-[480px]!",
    children: null
  },
  argTypes: {
    children: {
      table: {
        disable: true
      }
    },
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: ModalProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open check-in" />
        <DialogModal {...args} open={open} onClose={() => setOpen(false)} subtitle={args.subtitle ?? ""} children={null} />
      </>;
  },
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Open check-in"
    }));
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", {
      name: "Check in Carla Öztürk?"
    });
    const banner = within(dialog).getByText("Check-in closed at 07:15").closest<HTMLElement>(".dialog-banner")!;
    await expect(within(dialog).getAllByRole("button", {
      name: /close/i
    })).toHaveLength(1);
    await userEvent.click(within(banner).getByRole("button", {
      name: /close/i
    }));
    await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "Sheet with banner",
  parameters: {
    a11y: openDialogA11y,
    design: figmaDesign("https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6616-1278")
  },
  args: {
    open: false,
    banner: {
      state: "info",
      title: "Changes apply from the next billing period"
    }
  },
  argTypes: {
    open: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: SheetProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open Sheet" />
        <DialogSheet {...args as SheetProps} open={open} onClose={() => setOpen(false)}>
          {args.children}
        </DialogSheet>
      </>;
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: openDialogA11y
  },
  args: {
    open: false,
    withGrabHandler: true,
    stepless: true
  },
  argTypes: {
    open: {
      control: {
        type: "boolean"
      }
    },
    withGrabHandler: {
      control: {
        type: "boolean"
      }
    },
    stepless: {
      control: {
        type: "boolean"
      }
    }
  },
  render: (args: SheetProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(args.open || false);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      setOpen(args.open || false);
    }, [args.open]);
    return <>
        <Button onClick={() => setOpen(true)} label="Open Sheet" />
        <DialogSheet {...args as SheetProps} open={open} onClose={() => setOpen(false)}>
          {args.children}
        </DialogSheet>
      </>;
  },
  play: expectDialogNamedByTitle("Open Sheet")
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`Modal`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...Modal,
  name: "Modal keeps open after a drag onto the backdrop",
  play: async ({
    canvas,
    canvasElement,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Open Modal"
    }));
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", {
      name: "Dialog Title"
    });
    const backdrop = dialog.parentElement!;
    await fireEvent.pointerDown(within(dialog).getByText("Children"));
    await fireEvent.click(backdrop);
    await expect(dialog).toBeInTheDocument();
    await fireEvent.pointerDown(backdrop);
    await fireEvent.click(backdrop);
    // The exit animation keeps the panel around for a moment.
    await waitFor(() => expect(body.queryByRole("dialog", {
      name: "Dialog Title"
    })).not.toBeInTheDocument());
  }
}`,...V.parameters?.docs?.source},description:{story:`A drag that starts inside the panel - a slider knob, a text selection - and
is released over the backdrop fires the click on the backdrop; the dialog
has to stay. A press that starts on the backdrop still closes it.`,...V.parameters?.docs?.description}}},H=[`HeaderComponent`,`HeaderWithBack`,`HeaderSmall`,`BodyComponent`,`FooterComponent`,`FooterWithSlot`,`Modal`,`ModalFixedWidthConfirm`,`ModalFullscreen`,`ModalCenteredFooter`,`ModalStep`,`ModalWithBanner`,`SheetWithBanner`,`Sheet`,`Playground`,`ModalDragReleasedOnBackdrop`]}))();export{k as BodyComponent,A as FooterComponent,j as FooterWithSlot,E as HeaderComponent,O as HeaderSmall,D as HeaderWithBack,M as Modal,F as ModalCenteredFooter,V as ModalDragReleasedOnBackdrop,N as ModalFixedWidthConfirm,P as ModalFullscreen,I as ModalStep,L as ModalWithBanner,B as Playground,z as Sheet,R as SheetWithBanner,H as __namedExportsOrder,C as default};