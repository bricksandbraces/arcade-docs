import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Dt as n,Ji as r,Oa as i,On as a,Pt as o,Sc as s,Sl as c,St as l,Tt as ee,Xi as u,Xt as d,Yi as f,ea as p,kt as te,nn as ne,qt as m,sl as h,t as g,tn as _}from"./iframe-B5WrvooZ.js";function v({initial:e,children:t}){let[n,r]=(0,S.useState)(e);return(0,C.jsx)(C.Fragment,{children:t(n,r)})}function y({children:e}){return(0,C.jsx)(`div`,{className:`gap-2xlg p-2xlg flex w-fit max-w-full flex-col`,children:i.map(t=>(0,C.jsxs)(`div`,{className:`gap-md flex flex-col`,children:[(0,C.jsx)(`span`,{className:`typography-label text-text-accent`,children:t}),e(t)]},t))})}function b(e,t){let n=e.querySelector(t);if(!n)throw Error(`No ${t} rendered`);return n}function x(){let[e,t]=(0,S.useState)(!1),[i,c]=(0,S.useState)(Z),h=e?`generated`:`generating`,g=e=>c(t=>({...t,...e})),v={aiStatus:h,reserveInlineNotificationHeight:!1};return(0,C.jsxs)(`div`,{className:`gap-xlg p-2xlg flex w-fit max-w-full flex-col`,children:[(0,C.jsx)(s,{label:e?`Generate again`:`Finish generating`,onClick:()=>{c(e?Z:re),t(!e)}}),(0,C.jsx)(r,{...v,id:`ai-arrive-text`,value:i.name,label:`Course name`,onChange:e=>g({name:e.currentTarget.value})}),(0,C.jsx)(o,{...v,id:`ai-arrive-area`,value:i.description,label:`Description`,onChange:e=>g({description:e.currentTarget.value})}),(0,C.jsx)(m,{...v,id:`ai-arrive-password`,value:i.code,label:`Access code`,onChange:e=>g({code:e.currentTarget.value})}),(0,C.jsx)(ne,{...v,id:`ai-arrive-address`,value:i.address,label:`Studio address`,suggestions:[],onSuggestionSelect:k,onChange:e=>g({address:e.currentTarget.value})}),(0,C.jsx)(_,{...v,id:`ai-arrive-group`,value:i.link,label:`Booking link`,prefix:`https://`,onChange:e=>g({link:e.currentTarget.value})}),(0,C.jsx)(a,{id:`ai-arrive-search`,aiStatus:h,value:i.search,onChange:e=>g({search:e})}),(0,C.jsx)(n,{id:`ai-arrive-capacity`,label:`Capacity`,aiStatus:h,value:i.capacity,onValueChange:e=>g({capacity:e}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(ee,{id:`ai-arrive-duration`,label:`Interval`,aiStatus:h,value:i.duration,onValueChange:e=>g({duration:e}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(l,{id:`ai-arrive-color`,label:`Accent colour`,aiStatus:h,value:i.color,onValueChange:e=>g({color:e??``}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(u,{id:`ai-arrive-currency`,label:`Monthly fee`,currency:`EUR`,locale:`en`,aiStatus:h,value:i.fee,onValueChange:e=>g({fee:e??null}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(d,{id:`ai-arrive-date`,kind:`single`,label:`Start date`,aiStatus:h,value:i.date,onChange:e=>g({date:e}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(d,{id:`ai-arrive-range`,kind:`range`,startLabel:`From`,endLabel:`To`,aiStatus:h,startValue:i.from,endValue:i.to,onRangeChange:(e,t)=>g({from:e,to:t}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(f,{id:`ai-arrive-select`,label:`Course`,aiStatus:h,options:A,value:i.course,onChange:e=>g({course:e}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(p,{label:`Next course`,title:`Select a course`,size:`medium`,aiStatus:h,items:A,value:i.nextCourse||null,onChange:e=>g({nextCourse:e??``}),reserveInlineNotificationHeight:!1}),(0,C.jsx)(te,{id:`ai-arrive-sessions`,label:`Sessions per week`,aiStatus:h,value:i.sessions,min:1,max:7,onChange:e=>g({sessions:e}),reserveInlineNotificationHeight:!1})]})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,re,Q,$,ie;e((()=>{S=t(c(),1),g(),C=h(),{expect:w,userEvent:T,waitFor:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/AI Status`,parameters:{a11y:{test:`off`},docs:{description:{component:"`aiStatus` marks a field an AI is working on. `generating`: brand border, a\nglow travelling along it and a shimmer wiping across the text. `generated`:\nthe glow settles into a faint halo, the brand border stays.\n\nOne story per field component, each showing both statuses. Hovering a\n`generated` field shows a tooltip; editing it drops the status."}}}},k=()=>void 0,A=[{value:`flow`,label:`Morning Flow`},{value:`power`,label:`Power Yoga`},{value:`yin`,label:`Yin Yoga`}],j=e=>e.querySelectorAll(`.ai-glow-generated`).length,M=4e3,N={render:()=>(0,C.jsx)(()=>{let[e,t]=(0,S.useState)(),[n,i]=(0,S.useState)(`Yoga`);return(0,S.useEffect)(()=>{if(e!==`generating`)return;let n=window.setTimeout(()=>{i(`Morning Flow`),t(`generated`)},M);return()=>window.clearTimeout(n)},[e]),(0,C.jsxs)(`div`,{className:`gap-xlg p-2xlg flex flex-col`,children:[(0,C.jsx)(r,{id:`ai-lifecycle`,label:`Course name`,aiStatus:e,value:n,onChange:n=>{i(n.target.value),e===`generated`&&t(void 0)},reserveInlineNotificationHeight:!1}),(0,C.jsxs)(`div`,{className:`gap-sm flex`,children:[(0,C.jsx)(s,{label:`Improve with AI`,disabled:e===`generating`,onClick:()=>t(`generating`)}),(0,C.jsx)(s,{kind:`secondary`,label:`Accept`,disabled:e!==`generated`,onClick:()=>t(void 0)})]})]})},{})},P={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(r,{id:`ai-text-input-${e}`,label:`Course name`,aiStatus:e,defaultValue:`Morning Flow`,reserveInlineNotificationHeight:!1})})},F={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(o,{id:`ai-text-area-${e}`,label:`Description`,aiStatus:e,defaultValue:`A calm start into the day with breath work.`,reserveInlineNotificationHeight:!1})})},I={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(m,{id:`ai-password-input-${e}`,label:`Access code`,aiStatus:e,defaultValue:`morning-flow`,defaultVisible:!0,reserveInlineNotificationHeight:!1})})},L={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:12,children:(t,r)=>(0,C.jsx)(n,{id:`ai-number-input-${e}`,label:`Participants`,aiStatus:e,value:t,onValueChange:r,reserveInlineNotificationHeight:!1})})})},R={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:90,children:(t,n)=>(0,C.jsx)(ee,{id:`ai-time-input-${e}`,label:`Duration`,aiStatus:e,value:t,onValueChange:n,reserveInlineNotificationHeight:!1})})})},z={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:new Date(2026,10,12),children:(t,n)=>(0,C.jsx)(d,{id:`ai-date-input-${e}`,kind:`single`,label:`Start date`,aiStatus:e,value:t,onChange:n})})}),play:async({canvasElement:e})=>{await E(()=>w(j(e)).toBe(1))}},B={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:[new Date(2026,10,12),new Date(2026,10,20)],children:([t,n],r)=>(0,C.jsx)(d,{id:`ai-date-range-input-${e}`,kind:`range`,startLabel:`Start date`,endLabel:`End date`,aiStatus:e,startValue:t,endValue:n,onRangeChange:(e,t)=>r([e,t])})})}),play:async({canvasElement:e})=>{await E(()=>w(j(e)).toBe(2))}},V={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(u,{id:`ai-currency-input-${e}`,label:`Monthly fee`,currency:`EUR`,locale:`en`,aiStatus:e,defaultValue:1234.5,reserveInlineNotificationHeight:!1})}),play:async({canvasElement:e})=>{let t=b(e,`#ai-currency-input-generated`);t.focus(),await E(()=>w(t.value).toBe(`1234.50`)),await w(j(e)).toBe(1),t.blur()}},H={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(l,{id:`ai-color-input-${e}`,label:`Accent colour`,aiStatus:e,defaultValue:`#6366F1`,reserveInlineNotificationHeight:!1})})},U={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:`Kastanienallee 12`,children:(t,n)=>(0,C.jsx)(ne,{id:`ai-address-input-${e}`,label:`Studio address`,aiStatus:e,value:t,suggestions:[],onSuggestionSelect:k,onChange:e=>n(e.target.value),reserveInlineNotificationHeight:!1})})})},W={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(a,{id:`ai-search-${e}`,aiStatus:e,defaultValue:`Morning Flow`})})},G={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(_,{id:`ai-input-group-${e}`,label:`Booking link`,prefix:`https://`,suffix:`.com`,aiStatus:e,defaultValue:`orapulse`,reserveInlineNotificationHeight:!1})})},K={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:`flow`,children:(t,n)=>(0,C.jsx)(f,{id:`ai-select-${e}`,label:`Course`,aiStatus:e,options:A,value:t,onChange:n,reserveInlineNotificationHeight:!1})})})},q={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:`flow`,children:(t,n)=>(0,C.jsx)(p,{label:`Course`,title:`Select a course`,size:`medium`,aiStatus:e,items:A,value:t,onChange:n})})})},J={render:()=>(0,C.jsx)(y,{children:e=>(0,C.jsx)(v,{initial:3,children:(t,n)=>(0,C.jsx)(te,{id:`ai-number-dropdown-${e}`,label:`Sessions per week`,aiStatus:e,value:t,min:1,max:7,onChange:n,reserveInlineNotificationHeight:!1})})})},Y=[`error`,`warning`],X={render:()=>(0,C.jsx)(`div`,{className:`gap-2xlg p-2xlg flex w-fit max-w-full flex-col`,children:Y.map(e=>(0,C.jsxs)(`div`,{className:`gap-xlg flex flex-col`,children:[(0,C.jsx)(r,{id:`ai-${e}-text-input`,label:`Text input, ${e}`,aiStatus:`generated`,state:e,errorMessage:`Error message`,warningMessage:`Warning message`,defaultValue:`Morning Flow`}),(0,C.jsx)(f,{id:`ai-${e}-select`,label:`Select, ${e}`,aiStatus:`generated`,state:e,errorMessage:`Error message`,warningMessage:`Warning message`,options:A,value:`flow`,onChange:k})]},e))})},Z={name:``,description:``,code:``,address:``,link:``,search:``,color:``,fee:null,date:null,from:null,to:null,course:``,nextCourse:``,sessions:null,capacity:void 0,duration:void 0},re={name:`Morning Flow`,description:`A calm start into the day.`,code:`morning-flow`,address:`Pappelallee 78, Berlin`,link:`orapulse.com/flow`,search:`Yoga`,color:`#6366F1`,fee:1234.5,date:new Date(2026,10,12),from:new Date(2026,10,12),to:new Date(2026,10,20),course:`flow`,nextCourse:`power`,sessions:3,capacity:12,duration:90},Q={render:()=>(0,C.jsx)(x,{})},$={render:()=>(0,C.jsx)(x,{}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.ai-glow-generating`).length;await w(t).toBe(16),await T.click(D(e).getByRole(`button`,{name:`Finish generating`})),await E(()=>w(b(e,`#ai-arrive-date`).value).not.toBe(``)),await w(j(e)).toBe(t),await w(b(e,`#ai-arrive-capacity`).value).toBe(`12`),await w(b(e,`#ai-arrive-duration`).value).toBe(`1:30`);let n=t;for(let t of[`text`,`area`,`password`,`address`,`group`,`search`,`capacity`,`duration`,`color`,`currency`,`date`,`range-end`])await T.type(b(e,`#ai-arrive-${t}`),`{Backspace}`),--n,await E(()=>w(j(e)).toBe(n))}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    const Demo = () => {
      const [aiStatus, setAIStatus] = useState<InputAIStatus | undefined>();
      const [value, setValue] = useState("Yoga");

      // Stand-in for the model response arriving after a while
      useEffect(() => {
        if (aiStatus !== "generating") return undefined;
        const timeout = window.setTimeout(() => {
          setValue("Morning Flow");
          setAIStatus("generated");
        }, GENERATION_MS);
        return () => window.clearTimeout(timeout);
      }, [aiStatus]);
      return <div className="gap-xlg p-2xlg flex flex-col">
          <TextInputField id="ai-lifecycle" label="Course name" aiStatus={aiStatus} value={value} onChange={event => {
          setValue(event.target.value);
          // The field drops the status on its own; keep the story in sync.
          if (aiStatus === "generated") setAIStatus(undefined);
        }} reserveInlineNotificationHeight={false} />
          <div className="gap-sm flex">
            <Button label="Improve with AI" disabled={aiStatus === "generating"} onClick={() => setAIStatus("generating")} />
            <Button kind="secondary" label="Accept" disabled={aiStatus !== "generated"} onClick={() => setAIStatus(undefined)} />
          </div>
        </div>;
    };
    return <Demo />;
  }
}`,...N.parameters?.docs?.source},description:{story:`Runs the full sequence: idle, generating, generated, then accepted or edited.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <TextInputField id={\`ai-text-input-\${aiStatus}\`} label="Course name" aiStatus={aiStatus} defaultValue="Morning Flow" reserveInlineNotificationHeight={false} />}
    </BothStatuses>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <TextAreaField id={\`ai-text-area-\${aiStatus}\`} label="Description" aiStatus={aiStatus} defaultValue="A calm start into the day with breath work." reserveInlineNotificationHeight={false} />}
    </BothStatuses>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <PasswordInputField id={\`ai-password-input-\${aiStatus}\`} label="Access code" aiStatus={aiStatus} defaultValue="morning-flow" defaultVisible reserveInlineNotificationHeight={false} />}
    </BothStatuses>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<number | undefined> initial={12}>
          {(value, setValue) => <NumberInputField id={\`ai-number-input-\${aiStatus}\`} label="Participants" aiStatus={aiStatus} value={value} onValueChange={setValue} reserveInlineNotificationHeight={false} />}
        </WithValue>}
    </BothStatuses>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<number | undefined> initial={90}>
          {(value, setValue) => <TimeInputField id={\`ai-time-input-\${aiStatus}\`} label="Duration" aiStatus={aiStatus} value={value} onValueChange={setValue} reserveInlineNotificationHeight={false} />}
        </WithValue>}
    </BothStatuses>
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<Date | null> initial={new Date(2026, 10, 12)}>
          {(value, setValue) => <DateInputField id={\`ai-date-input-\${aiStatus}\`} kind="single" label="Start date" aiStatus={aiStatus} value={value} onChange={setValue} />}
        </WithValue>}
    </BothStatuses>,
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(countGenerated(canvasElement)).toBe(1));
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<[Date | null, Date | null]> initial={[new Date(2026, 10, 12), new Date(2026, 10, 20)]}>
          {([start, end], setRange) => <DateInputField id={\`ai-date-range-input-\${aiStatus}\`} kind="range" startLabel="Start date" endLabel="End date" aiStatus={aiStatus} startValue={start} endValue={end} onRangeChange={(nextStart, nextEnd) => setRange([nextStart, nextEnd])} />}
        </WithValue>}
    </BothStatuses>,
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => expect(countGenerated(canvasElement)).toBe(2));
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <CurrencyInputField id={\`ai-currency-input-\${aiStatus}\`} label="Monthly fee" currency="EUR" locale="en" aiStatus={aiStatus} defaultValue={1234.5} reserveInlineNotificationHeight={false} />}
    </BothStatuses>,
  play: async ({
    canvasElement
  }) => {
    const input = getField(canvasElement, "#ai-currency-input-generated");
    // Focus drops the grouping separator, which is not an edit.
    input.focus();
    await waitFor(() => expect(input.value).toBe("1234.50"));
    await expect(countGenerated(canvasElement)).toBe(1);
    input.blur();
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <ColorInputField id={\`ai-color-input-\${aiStatus}\`} label="Accent colour" aiStatus={aiStatus} defaultValue="#6366F1" reserveInlineNotificationHeight={false} />}
    </BothStatuses>
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue initial="Kastanienallee 12">
          {(value, setValue) => <AddressInputField id={\`ai-address-input-\${aiStatus}\`} label="Studio address" aiStatus={aiStatus} value={value} suggestions={[]} onSuggestionSelect={noop} onChange={event => setValue(event.target.value)} reserveInlineNotificationHeight={false} />}
        </WithValue>}
    </BothStatuses>
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <SearchField id={\`ai-search-\${aiStatus}\`} aiStatus={aiStatus} defaultValue="Morning Flow" />}
    </BothStatuses>
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <InputGroupField id={\`ai-input-group-\${aiStatus}\`} label="Booking link" prefix="https://" suffix=".com" aiStatus={aiStatus} defaultValue="orapulse" reserveInlineNotificationHeight={false} />}
    </BothStatuses>
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue initial="flow">
          {(value, setValue) => <SelectField id={\`ai-select-\${aiStatus}\`} label="Course" aiStatus={aiStatus} options={courseOptions} value={value} onChange={setValue} reserveInlineNotificationHeight={false} />}
        </WithValue>}
    </BothStatuses>
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<string | null> initial="flow">
          {(value, setValue) => <DropdownField label="Course" title="Select a course" size="medium" aiStatus={aiStatus} items={courseOptions} value={value} onChange={setValue} />}
        </WithValue>}
    </BothStatuses>
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <BothStatuses>
      {aiStatus => <WithValue<number | null> initial={3}>
          {(value, setValue) => <NumberDropdownField id={\`ai-number-dropdown-\${aiStatus}\`} label="Sessions per week" aiStatus={aiStatus} value={value} min={1} max={7} onChange={setValue} reserveInlineNotificationHeight={false} />}
        </WithValue>}
    </BothStatuses>
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:'{\n  render: () => <div className="gap-2xlg p-2xlg flex w-fit max-w-full flex-col">\n      {fieldStates.map(state => <div key={state} className="gap-xlg flex flex-col">\n          <TextInputField id={`ai-${state}-text-input`} label={`Text input, ${state}`} aiStatus="generated" state={state} errorMessage="Error message" warningMessage="Warning message" defaultValue="Morning Flow" />\n          <SelectField id={`ai-${state}-select`} label={`Select, ${state}`} aiStatus="generated" state={state} errorMessage="Error message" warningMessage="Warning message" options={courseOptions} value="flow" onChange={noop} />\n        </div>)}\n    </div>\n}',...X.parameters?.docs?.source},description:{story:`A field in error or warning keeps its status border and message. The AI
status then only adds the resting halo, tinted in the status colour; the
light, the text shimmer and the tooltip are left out.`,...X.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => <SuggestionForm />
}`,...Q.parameters?.docs?.source},description:{story:`The light travels around every field until "Finish generating" fills in all
values at once. The fields then keep a still halo until they are edited.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <SuggestionForm />,
  play: async ({
    canvasElement
  }) => {
    const fields = canvasElement.querySelectorAll(".ai-glow-generating").length;
    await expect(fields).toBe(16);
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Finish generating"
    }));
    await waitFor(() => expect(getField(canvasElement, "#ai-arrive-date").value).not.toBe(""));
    await expect(countGenerated(canvasElement)).toBe(fields);
    await expect(getField(canvasElement, "#ai-arrive-capacity").value).toBe("12");
    await expect(getField(canvasElement, "#ai-arrive-duration").value).toBe("1:30");
    let left = fields;
    for (const id of ["text", "area", "password", "address", "group", "search", "capacity", "duration", "color", "currency", "date", "range-end"]) {
      await userEvent.type(getField(canvasElement, \`#ai-arrive-\${id}\`), "{Backspace}");
      left -= 1;
      await waitFor(() => expect(countGenerated(canvasElement)).toBe(left));
    }
  }
}`,...$.parameters?.docs?.source},description:{story:`Each field drops the halo on its first edit; the others keep theirs.`,...$.parameters?.docs?.description}}},ie=[`Lifecycle`,`TextInput`,`TextArea`,`PasswordInput`,`NumberInput`,`TimeInput`,`DateInput`,`DateRangeInput`,`CurrencyInput`,`ColorInput`,`AddressInput`,`Search`,`InputGroup`,`Select`,`Dropdown`,`NumberDropdown`,`ErrorAndWarning`,`ValueArrivesWithStatus`,`EditDropsStatus`]}))();export{U as AddressInput,H as ColorInput,V as CurrencyInput,z as DateInput,B as DateRangeInput,q as Dropdown,$ as EditDropsStatus,X as ErrorAndWarning,G as InputGroup,N as Lifecycle,J as NumberDropdown,L as NumberInput,I as PasswordInput,W as Search,K as Select,F as TextArea,P as TextInput,R as TimeInput,Q as ValueArrivesWithStatus,ie as __namedExportsOrder,O as default};