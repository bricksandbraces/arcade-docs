import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Cn as n,Fs as r,Ho as i,Ia as a,Ks as o,La as s,Ma as c,Mr as l,Ra as u,Xo as d,Xr as f,Zs as p,al as m,bl as h,ec as g,t as _,ts as v,xo as y,za as b}from"./iframe-DF8M7tSO.js";import{n as x,t as S}from"./figmaDesign-D2IpkIki.js";function C(){return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(c,{value:`card`,icon:(0,E.jsx)(r,{}),title:`Card`,description:`Pay at the card reader`}),(0,E.jsx)(c,{value:`sepa`,icon:(0,E.jsx)(g,{}),title:`SEPA direct debit`,description:`DE89 •••• 3000`}),(0,E.jsx)(c,{value:`next-debit`,icon:(0,E.jsx)(p,{}),title:`Add to next debit`,description:`Collected with the next membership fee`}),(0,E.jsx)(c,{value:`external`,icon:(0,E.jsx)(o,{}),title:`Paid outside Orapulse`,description:`Cash or bank transfer, recorded only`})]})}function w({href:e,...t}){if(!e)throw Error(`StrictLink needs an href`);return(0,E.jsx)(`a`,{href:e,"data-strict-link":!0,...t})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{_(),y(),T=t(h(),1),x(),E=m(),{action:D}=__STORYBOOK_MODULE_ACTIONS__,{expect:O,fn:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/OptionList`,component:a,tags:[`autodocs`],parameters:{design:S(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=6484-1305`),docs:{description:{component:"Divided rows in one card, each with an optional icon, a title and a description. The `radio` variant is an exclusive choice, e.g. payment methods in a checkout dialog; the `check` variant is the same choice marked with a trailing checkmark; the `chevron` variant turns the rows into actions or links. The list has no visible label of its own: name it with `aria-label` or `aria-labelledby`."}}},argTypes:{variant:{control:{type:`inline-radio`},options:b},iconStyle:{control:{type:`inline-radio`},options:u},descriptionPosition:{control:{type:`inline-radio`},options:s}}},j=`w-[400px] max-w-full`,M=e=>{let[t,n]=T.useState(`card`);return(0,E.jsx)(a,{...e,className:j,value:t,onChange:e=>{D(`onChange`)(e),n(e)},children:(0,E.jsx)(C,{})})},M.args={"aria-label":`Payment method`,iconStyle:`contained`,descriptionPosition:`below`,disabled:!1},N=()=>(0,E.jsx)(a,{className:j,variant:`check`,"aria-label":`Payment method`,defaultValue:`card`,children:(0,E.jsx)(C,{})}),N.parameters={docs:{description:{story:'`variant="check"` is the same exclusive choice as `radio`: only the selected row shows a trailing checkmark.'}}},P=()=>(0,E.jsxs)(a,{className:j,variant:`chevron`,"aria-label":`Contact member`,children:[(0,E.jsx)(c,{icon:(0,E.jsx)(v,{}),title:`Email member`,description:`Send a reminder or notice from your templates`,onClick:D(`onClick`)}),(0,E.jsx)(c,{icon:(0,E.jsx)(d,{}),title:`Send a message`,description:`Reaches the member in the app`,onClick:D(`onClick`)}),(0,E.jsx)(c,{icon:(0,E.jsx)(i,{}),title:`Print a letter`,description:`No printer connected`,onClick:D(`onClick`),disabled:!0})]}),P.parameters={docs:{description:{story:'`variant="chevron"` renders every row as a button with a trailing chevron. Rows take `onClick`, or `href` (plus `linkComponent`) to render as a real link.'}}},F=()=>(0,E.jsxs)(a,{className:j,variant:`chevron`,"aria-label":`Settings`,children:[(0,E.jsx)(c,{href:`#payment-methods`,icon:(0,E.jsx)(r,{}),title:`Payment methods`,description:`Cards and SEPA mandates`}),(0,E.jsx)(c,{href:`#bank-accounts`,icon:(0,E.jsx)(g,{}),title:`Bank accounts`,description:`Payout accounts of the studio`})]}),I=()=>(0,E.jsxs)(`div`,{className:`gap-xlg flex flex-col`,children:[(0,E.jsx)(a,{className:j,iconStyle:`plain`,"aria-label":`Payment method`,defaultValue:`card`,children:(0,E.jsx)(C,{})}),(0,E.jsxs)(a,{className:j,variant:`chevron`,iconStyle:`plain`,"aria-label":`Settings`,children:[(0,E.jsx)(c,{href:`#payment-methods`,icon:(0,E.jsx)(r,{}),title:`Payment methods`,description:`Cards and SEPA mandates`}),(0,E.jsx)(c,{href:`#bank-accounts`,icon:(0,E.jsx)(g,{}),title:`Bank accounts`,description:`Payout accounts of the studio`})]})]}),I.parameters={docs:{description:{story:'`iconStyle="plain"` renders the bare glyph instead of the `ProductIcon` tile.'}}},L=()=>(0,E.jsxs)(`div`,{className:`gap-xlg flex flex-col`,children:[(0,E.jsxs)(a,{className:j,descriptionPosition:`above`,"aria-label":`Membership`,defaultValue:`flex`,children:[(0,E.jsx)(c,{value:`flex`,icon:(0,E.jsx)(p,{}),title:`Flex membership`,description:`Monthly`}),(0,E.jsx)(c,{value:`annual`,icon:(0,E.jsx)(p,{}),title:`Annual membership`,description:`12 months`}),(0,E.jsx)(c,{value:`ten-pack`,icon:(0,E.jsx)(o,{}),title:`10 class pack`,description:`One-time`})]}),(0,E.jsxs)(a,{className:j,variant:`chevron`,iconStyle:`plain`,descriptionPosition:`above`,"aria-label":`Payment details`,children:[(0,E.jsx)(c,{href:`#payment-method`,icon:(0,E.jsx)(r,{}),title:`Visa ending in 4242`,description:`Payment method`}),(0,E.jsx)(c,{href:`#payout-account`,icon:(0,E.jsx)(g,{}),title:`DE89 •••• 3000`,description:`Payout account`})]})]}),L.parameters={docs:{description:{story:'`descriptionPosition="above"` renders the description as an eyebrow over the title.'}}},R=()=>(0,E.jsxs)(a,{className:j,"aria-label":`Billing period`,defaultValue:`monthly`,children:[(0,E.jsx)(c,{value:`monthly`,title:`Monthly`,description:`Billed once per month, cancel anytime`}),(0,E.jsx)(c,{value:`yearly`,title:`Yearly`,description:`Billed once per year, two months free`})]}),z=()=>(0,E.jsxs)(a,{className:j,"aria-label":`Payment method`,defaultValue:`card`,children:[(0,E.jsx)(c,{value:`card`,icon:(0,E.jsx)(r,{}),title:`Card`}),(0,E.jsx)(c,{value:`sepa`,icon:(0,E.jsx)(g,{}),title:`SEPA direct debit`}),(0,E.jsx)(c,{value:`cash`,icon:(0,E.jsx)(o,{}),title:`Cash`})]}),B=()=>(0,E.jsxs)(a,{className:j,"aria-label":`Payment method`,defaultValue:`card`,children:[(0,E.jsx)(c,{value:`card`,icon:(0,E.jsx)(r,{}),iconColor:`blue`,title:`Card`,description:`Pay at the card reader`}),(0,E.jsx)(c,{value:`sepa`,icon:(0,E.jsx)(g,{}),iconColor:`green`,title:`SEPA direct debit`,description:`DE89 •••• 3000`}),(0,E.jsx)(c,{value:`external`,icon:(0,E.jsx)(o,{}),iconColor:`orange`,title:`Paid outside Orapulse`,description:`Cash or bank transfer, recorded only`})]}),V=()=>(0,E.jsxs)(a,{className:j,"aria-label":`Payment method`,defaultValue:`card`,children:[(0,E.jsx)(c,{value:`card`,icon:(0,E.jsx)(r,{}),title:`Card`,description:`Pay at the card reader`}),(0,E.jsx)(c,{value:`sepa`,icon:(0,E.jsx)(g,{}),title:`SEPA direct debit`,description:`No mandate on file`,disabled:!0}),(0,E.jsx)(c,{value:`external`,icon:(0,E.jsx)(o,{}),title:`Paid outside Orapulse`,description:`Cash or bank transfer, recorded only`})]}),H=()=>(0,E.jsx)(a,{className:j,"aria-label":`Payment method`,defaultValue:`card`,disabled:!0,children:(0,E.jsx)(C,{})}),U={render:()=>(0,E.jsxs)(`div`,{className:`gap-xlg flex flex-col`,children:[(0,E.jsx)(f,{className:j,items:4}),(0,E.jsx)(f,{className:j,variant:`chevron`,iconStyle:`plain`}),(0,E.jsx)(f,{className:j,variant:`check`})]})},W={parameters:{controls:{disable:!0}},render:()=>(0,E.jsxs)(l,{className:`gap-xlg p-xlg flex w-[448px] max-w-full flex-col`,children:[(0,E.jsx)(a,{"aria-label":`From context`,defaultValue:`card`,children:(0,E.jsx)(C,{})}),(0,E.jsx)(a,{"aria-label":`From prop`,surface:`onCard`,variant:`chevron`,children:(0,E.jsx)(c,{title:`Payment methods`,href:`#payment-methods`})}),(0,E.jsx)(f,{"data-testid":`skeleton`})]}),play:async({canvas:e})=>{let t=e=>getComputedStyle(e).backgroundColor,n=t(e.getByRole(`group`,{name:`From prop`}));await O(t(e.getByRole(`radiogroup`,{name:`From context`}))).toBe(n),await O(t(e.getByTestId(`skeleton`))).toBe(n)}},G={tags:[`!autodocs`],parameters:{controls:{disable:!0}},render:()=>(0,E.jsx)(n,{open:!0,onClose:D(`onClose`),title:`Payment method`,subtitle:`Choose how the member pays`,children:(0,E.jsx)(a,{"aria-label":`Payment method`,defaultValue:`card`,children:(0,E.jsx)(C,{})})})},K={args:{"aria-label":`Payment method`,defaultValue:`card`,onChange:k()},render:e=>(0,E.jsxs)(a,{...e,className:j,children:[(0,E.jsx)(c,{value:`card`,title:`Card`}),(0,E.jsx)(c,{value:`sepa`,title:`SEPA direct debit`,disabled:!0}),(0,E.jsx)(c,{value:`cash`,title:`Cash`})]}),play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`radio`,{name:`Card`}),i=t.getByRole(`radio`,{name:`SEPA direct debit`}),a=t.getByRole(`radio`,{name:`Cash`});await O(r).toBeChecked(),await n.click(t.getByText(`Cash`)),await O(a).toBeChecked(),await O(r).not.toBeChecked(),await O(e.onChange).toHaveBeenLastCalledWith(`cash`,O.anything()),await n.keyboard(`{ArrowUp}`),await O(r).toBeChecked(),await O(e.onChange).toHaveBeenCalledTimes(2),await O(i).toBeDisabled(),await n.click(t.getByText(`SEPA direct debit`)),await O(i).not.toBeChecked(),await O(e.onChange).toHaveBeenCalledTimes(2)}},q={args:{"aria-label":`Payment method`,variant:`check`,value:`card`,onChange:k()},render:e=>(0,E.jsxs)(a,{...e,className:j,children:[(0,E.jsx)(c,{value:`card`,title:`Card`}),(0,E.jsx)(c,{value:`cash`,title:`Cash`})]}),play:async({args:e,canvas:t,userEvent:n})=>{await n.click(t.getByText(`Cash`)),await O(e.onChange).toHaveBeenCalledWith(`cash`,O.anything()),await O(t.getByRole(`radio`,{name:`Card`})).toBeChecked(),await O(t.getByRole(`radio`,{name:`Cash`})).not.toBeChecked()}},J=k(e=>e.preventDefault()),Y={parameters:{controls:{disable:!0}},beforeEach:()=>{J.mockClear()},render:()=>(0,E.jsxs)(a,{className:j,variant:`chevron`,"aria-label":`Settings`,children:[(0,E.jsx)(c,{title:`Send email`,onClick:J}),(0,E.jsx)(c,{title:`Payment methods`,href:`#payment-methods`,linkComponent:w,onClick:J}),(0,E.jsx)(c,{title:`Bank accounts`,href:`#bank-accounts`,linkComponent:w,onClick:J,disabled:!0})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Send email`})),await O(J).toHaveBeenCalledTimes(1);let n=e.getByRole(`link`,{name:`Payment methods`});await O(n).toHaveAttribute(`href`,`#payment-methods`),await O(n).toHaveAttribute(`data-strict-link`),await t.click(n),await O(J).toHaveBeenCalledTimes(2);let r=e.getByRole(`button`,{name:`Bank accounts`});await O(r).toBeDisabled(),await t.click(r),await t.tab(),await O(r).not.toHaveFocus(),await O(J).toHaveBeenCalledTimes(2)}},M.__docgenInfo={description:``,methods:[],displayName:`Playground`},N.__docgenInfo={description:``,methods:[],displayName:`Check`},P.__docgenInfo={description:``,methods:[],displayName:`Chevron`},F.__docgenInfo={description:``,methods:[],displayName:`ChevronLinks`},I.__docgenInfo={description:``,methods:[],displayName:`PlainIcons`},L.__docgenInfo={description:``,methods:[],displayName:`Eyebrow`},R.__docgenInfo={description:``,methods:[],displayName:`WithoutIcons`},z.__docgenInfo={description:``,methods:[],displayName:`TitleOnly`},B.__docgenInfo={description:``,methods:[],displayName:`IconColors`},V.__docgenInfo={description:``,methods:[],displayName:`DisabledItem`},H.__docgenInfo={description:``,methods:[],displayName:`Disabled`},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`(args: React.ComponentProps<typeof OptionList>) => {
  const [value, setValue] = React.useState("card");
  return <OptionList {...args} className={listClassName} value={value} onChange={next => {
    action("onChange")(next);
    setValue(next);
  }}>
      <PaymentOptions />
    </OptionList>;
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} variant="check" aria-label="Payment method" defaultValue="card">
    <PaymentOptions />
  </OptionList>`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} variant="chevron" aria-label="Contact member">
    <OptionListItem icon={<IconMail />} title="Email member" description="Send a reminder or notice from your templates" onClick={action("onClick")} />
    <OptionListItem icon={<IconMessage />} title="Send a message" description="Reaches the member in the app" onClick={action("onClick")} />
    <OptionListItem icon={<IconPrinter />} title="Print a letter" description="No printer connected" onClick={action("onClick")} disabled />
  </OptionList>`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} variant="chevron" aria-label="Settings">
    <OptionListItem href="#payment-methods" icon={<IconCreditCard />} title="Payment methods" description="Cards and SEPA mandates" />
    <OptionListItem href="#bank-accounts" icon={<IconBuildingBank />} title="Bank accounts" description="Payout accounts of the studio" />
  </OptionList>`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => <div className="gap-xlg flex flex-col">
    <OptionList className={listClassName} iconStyle="plain" aria-label="Payment method" defaultValue="card">
      <PaymentOptions />
    </OptionList>
    <OptionList className={listClassName} variant="chevron" iconStyle="plain" aria-label="Settings">
      <OptionListItem href="#payment-methods" icon={<IconCreditCard />} title="Payment methods" description="Cards and SEPA mandates" />
      <OptionListItem href="#bank-accounts" icon={<IconBuildingBank />} title="Bank accounts" description="Payout accounts of the studio" />
    </OptionList>
  </div>`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => <div className="gap-xlg flex flex-col">
    <OptionList className={listClassName} descriptionPosition="above" aria-label="Membership" defaultValue="flex">
      <OptionListItem value="flex" icon={<IconCalendarDollar />} title="Flex membership" description="Monthly" />
      <OptionListItem value="annual" icon={<IconCalendarDollar />} title="Annual membership" description="12 months" />
      <OptionListItem value="ten-pack" icon={<IconCash />} title="10 class pack" description="One-time" />
    </OptionList>
    <OptionList className={listClassName} variant="chevron" iconStyle="plain" descriptionPosition="above" aria-label="Payment details">
      <OptionListItem href="#payment-method" icon={<IconCreditCard />} title="Visa ending in 4242" description="Payment method" />
      <OptionListItem href="#payout-account" icon={<IconBuildingBank />} title="DE89 •••• 3000" description="Payout account" />
    </OptionList>
  </div>`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} aria-label="Billing period" defaultValue="monthly">
    <OptionListItem value="monthly" title="Monthly" description="Billed once per month, cancel anytime" />
    <OptionListItem value="yearly" title="Yearly" description="Billed once per year, two months free" />
  </OptionList>`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} aria-label="Payment method" defaultValue="card">
    <OptionListItem value="card" icon={<IconCreditCard />} title="Card" />
    <OptionListItem value="sepa" icon={<IconBuildingBank />} title="SEPA direct debit" />
    <OptionListItem value="cash" icon={<IconCash />} title="Cash" />
  </OptionList>`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} aria-label="Payment method" defaultValue="card">
    <OptionListItem value="card" icon={<IconCreditCard />} iconColor="blue" title="Card" description="Pay at the card reader" />
    <OptionListItem value="sepa" icon={<IconBuildingBank />} iconColor="green" title="SEPA direct debit" description="DE89 •••• 3000" />
    <OptionListItem value="external" icon={<IconCash />} iconColor="orange" title="Paid outside Orapulse" description="Cash or bank transfer, recorded only" />
  </OptionList>`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} aria-label="Payment method" defaultValue="card">
    <OptionListItem value="card" icon={<IconCreditCard />} title="Card" description="Pay at the card reader" />
    <OptionListItem value="sepa" icon={<IconBuildingBank />} title="SEPA direct debit" description="No mandate on file" disabled />
    <OptionListItem value="external" icon={<IconCash />} title="Paid outside Orapulse" description="Cash or bank transfer, recorded only" />
  </OptionList>`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => <OptionList className={listClassName} aria-label="Payment method" defaultValue="card" disabled>
    <PaymentOptions />
  </OptionList>`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-xlg flex flex-col">
      <OptionListSkeleton className={listClassName} items={4} />
      <OptionListSkeleton className={listClassName} variant="chevron" iconStyle="plain" />
      <OptionListSkeleton className={listClassName} variant="check" />
    </div>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Surface className="gap-xlg p-xlg flex w-[448px] max-w-full flex-col">
      <OptionList aria-label="From context" defaultValue="card">
        <PaymentOptions />
      </OptionList>
      <OptionList aria-label="From prop" surface="onCard" variant="chevron">
        <OptionListItem title="Payment methods" href="#payment-methods" />
      </OptionList>
      <OptionListSkeleton data-testid="skeleton" />
    </Surface>,
  play: async ({
    canvas
  }) => {
    const fill = (element: Element) => getComputedStyle(element).backgroundColor;
    const expected = fill(canvas.getByRole("group", {
      name: "From prop"
    }));
    await expect(fill(canvas.getByRole("radiogroup", {
      name: "From context"
    }))).toBe(expected);
    await expect(fill(canvas.getByTestId("skeleton"))).toBe(expected);
  }
}`,...W.parameters?.docs?.source},description:{story:"Inside a `Surface`, `Modal` or `Sheet` the list and its skeleton pick the fill without a prop.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // An open dialog would cover the docs page.
  tags: ["!autodocs"],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Modal open onClose={action("onClose")} title="Payment method" subtitle="Choose how the member pays">
      <OptionList aria-label="Payment method" defaultValue="card">
        <PaymentOptions />
      </OptionList>
    </Modal>
}`,...G.parameters?.docs?.source},description:{story:`In a dialog the list picks the same fill as on a card.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Payment method",
    defaultValue: "card",
    onChange: fn()
  },
  render: args => <OptionList {...args} className={listClassName}>
      <OptionListItem value="card" title="Card" />
      <OptionListItem value="sepa" title="SEPA direct debit" disabled />
      <OptionListItem value="cash" title="Cash" />
    </OptionList>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const card = canvas.getByRole("radio", {
      name: "Card"
    });
    const sepa = canvas.getByRole("radio", {
      name: "SEPA direct debit"
    });
    const cash = canvas.getByRole("radio", {
      name: "Cash"
    });
    await expect(card).toBeChecked();
    await userEvent.click(canvas.getByText("Cash"));
    await expect(cash).toBeChecked();
    await expect(card).not.toBeChecked();
    await expect(args.onChange).toHaveBeenLastCalledWith("cash", expect.anything());
    await userEvent.keyboard("{ArrowUp}");
    await expect(card).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
    await expect(sepa).toBeDisabled();
    await userEvent.click(canvas.getByText("SEPA direct debit"));
    await expect(sepa).not.toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(2);
  }
}`,...K.parameters?.docs?.source},description:{story:`Clicking a row or using the arrow keys selects it; a disabled row is skipped.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Payment method",
    variant: "check",
    value: "card",
    onChange: fn()
  },
  render: args => <OptionList {...args} className={listClassName}>
      <OptionListItem value="card" title="Card" />
      <OptionListItem value="cash" title="Cash" />
    </OptionList>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByText("Cash"));
    await expect(args.onChange).toHaveBeenCalledWith("cash", expect.anything());
    await expect(canvas.getByRole("radio", {
      name: "Card"
    })).toBeChecked();
    await expect(canvas.getByRole("radio", {
      name: "Cash"
    })).not.toBeChecked();
  }
}`,...q.parameters?.docs?.source},description:{story:"A controlled list reports the choice and keeps showing `value`.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  beforeEach: () => {
    onRowClick.mockClear();
  },
  render: () => <OptionList className={listClassName} variant="chevron" aria-label="Settings">
      <OptionListItem title="Send email" onClick={onRowClick} />
      <OptionListItem title="Payment methods" href="#payment-methods" linkComponent={StrictLink} onClick={onRowClick} />
      <OptionListItem title="Bank accounts" href="#bank-accounts" linkComponent={StrictLink} onClick={onRowClick} disabled />
    </OptionList>,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole("button", {
      name: "Send email"
    }));
    await expect(onRowClick).toHaveBeenCalledTimes(1);
    const link = canvas.getByRole("link", {
      name: "Payment methods"
    });
    await expect(link).toHaveAttribute("href", "#payment-methods");
    await expect(link).toHaveAttribute("data-strict-link");
    await userEvent.click(link);
    await expect(onRowClick).toHaveBeenCalledTimes(2);
    const disabledRow = canvas.getByRole("button", {
      name: "Bank accounts"
    });
    await expect(disabledRow).toBeDisabled();
    await userEvent.click(disabledRow);
    await userEvent.tab();
    await expect(disabledRow).not.toHaveFocus();
    await expect(onRowClick).toHaveBeenCalledTimes(2);
  }
}`,...Y.parameters?.docs?.source},description:{story:"Rows are buttons or links; a disabled link falls back to a disabled button and never reaches `linkComponent`.",...Y.parameters?.docs?.description}}},X=[`Playground`,`Check`,`Chevron`,`ChevronLinks`,`PlainIcons`,`Eyebrow`,`WithoutIcons`,`TitleOnly`,`IconColors`,`DisabledItem`,`Disabled`,`Skeleton`,`OnCard`,`OnElevation`,`SelectInteraction`,`ControlledInteraction`,`ChevronInteraction`]}))();export{N as Check,P as Chevron,Y as ChevronInteraction,F as ChevronLinks,q as ControlledInteraction,H as Disabled,V as DisabledItem,L as Eyebrow,B as IconColors,W as OnCard,G as OnElevation,I as PlainIcons,M as Playground,K as SelectInteraction,U as Skeleton,z as TitleOnly,R as WithoutIcons,X as __namedExportsOrder,A as default};