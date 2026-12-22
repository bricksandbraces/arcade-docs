import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{al as n,bl as r,ia as i,na as a,ra as o,t as s}from"./iframe-DF8M7tSO.js";import{n as c,t as l}from"./figmaDesign-D2IpkIki.js";var u,d,f,p,m,h,g,_,v,y;e((()=>{s(),u=t(r(),1),c(),d=n(),f={title:`Components/Chip`,component:a,tags:[`autodocs`],parameters:{design:l(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=5437-7335`),docs:{description:{component:'Toggleable chip for picking one or more options. `inverse` draws unselected chips on the base background for use on a secondary surface. `size="large"` matches the height of a medium input, `shadow` adds the subtle shadow inputs carry.'}}},argTypes:{variant:{control:`inline-radio`,options:i},size:{control:`inline-radio`,options:o}},args:{children:`Filter`,selected:!1,inverse:!1,variant:`rectangular`,size:`default`,shadow:!1,disabled:!1}},p={render:e=>{let[t,n]=(0,u.useState)(e.selected??!1);return(0,d.jsx)(`div`,{className:e.inverse?`bg-background-secondary p-md rounded-md`:`p-md`,children:(0,d.jsx)(a,{...e,selected:t,onClick:()=>n(e=>!e)})})}},m={render:()=>(0,d.jsx)(`div`,{className:`gap-lg flex flex-col`,children:i.map(e=>(0,d.jsxs)(`div`,{className:`gap-lg flex`,children:[(0,d.jsxs)(`div`,{className:`gap-sm p-md flex items-start`,children:[(0,d.jsx)(a,{variant:e,children:`Filter`}),(0,d.jsx)(a,{variant:e,selected:!0,children:`Filter`}),(0,d.jsx)(a,{variant:e,disabled:!0,children:`Filter`}),(0,d.jsx)(a,{variant:e,selected:!0,disabled:!0,children:`Filter`})]}),(0,d.jsxs)(`div`,{className:`gap-sm bg-background-secondary p-md flex items-start rounded-md`,children:[(0,d.jsx)(a,{variant:e,inverse:!0,children:`Filter`}),(0,d.jsx)(a,{variant:e,inverse:!0,selected:!0,children:`Filter`}),(0,d.jsx)(a,{variant:e,inverse:!0,disabled:!0,children:`Filter`})]})]},e))})},h={render:()=>(0,d.jsx)(`div`,{className:`gap-lg flex flex-col`,children:o.map(e=>(0,d.jsx)(`div`,{className:`gap-lg flex`,children:i.map(t=>(0,d.jsxs)(`div`,{className:`gap-sm p-md flex items-center`,children:[(0,d.jsx)(a,{size:e,variant:t,children:`Filter`}),(0,d.jsx)(a,{size:e,variant:t,selected:!0,children:`Filter`}),(0,d.jsx)(a,{size:e,variant:t,disabled:!0,children:`Filter`}),(0,d.jsx)(a,{size:e,variant:t,selected:!0,disabled:!0,children:`Filter`})]},t))},e))})},g={render:()=>(0,d.jsx)(`div`,{className:`gap-lg flex flex-col`,children:o.map(e=>(0,d.jsxs)(`div`,{className:`gap-sm p-md flex items-center`,children:[(0,d.jsx)(a,{size:e,shadow:!0,children:`Filter`}),(0,d.jsx)(a,{size:e,shadow:!0,selected:!0,children:`Filter`}),(0,d.jsx)(a,{size:e,shadow:!0,disabled:!0,children:`Filter`}),(0,d.jsx)(a,{size:e,shadow:!0,selected:!0,disabled:!0,children:`Filter`})]},e))})},_=[30,45,50,60,90],v={render:()=>{let[e,t]=(0,u.useState)(45);return(0,d.jsx)(`div`,{className:`gap-xs p-md flex`,children:_.map(n=>(0,d.jsxs)(a,{size:`large`,shadow:!0,selected:n===e,onClick:()=>t(n),children:[n,` min`]},n))})}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [selected, setSelected] = useState(args.selected ?? false);
    return <div className={args.inverse ? "bg-background-secondary p-md rounded-md" : "p-md"}>
        <Chip {...args} selected={selected} onClick={() => setSelected(prev => !prev)} />
      </div>;
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipVariants.map(variant => <div key={variant} className="gap-lg flex">
          <div className="gap-sm p-md flex items-start">
            <Chip variant={variant}>Filter</Chip>
            <Chip variant={variant} selected>
              Filter
            </Chip>
            <Chip variant={variant} disabled>
              Filter
            </Chip>
            <Chip variant={variant} selected disabled>
              Filter
            </Chip>
          </div>
          <div className="gap-sm bg-background-secondary p-md flex items-start rounded-md">
            <Chip variant={variant} inverse>
              Filter
            </Chip>
            <Chip variant={variant} inverse selected>
              Filter
            </Chip>
            <Chip variant={variant} inverse disabled>
              Filter
            </Chip>
          </div>
        </div>)}
    </div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipSizes.map(size => <div key={size} className="gap-lg flex">
          {ChipVariants.map(variant => <div key={variant} className="gap-sm p-md flex items-center">
              <Chip size={size} variant={variant}>
                Filter
              </Chip>
              <Chip size={size} variant={variant} selected>
                Filter
              </Chip>
              <Chip size={size} variant={variant} disabled>
                Filter
              </Chip>
              <Chip size={size} variant={variant} selected disabled>
                Filter
              </Chip>
            </div>)}
        </div>)}
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipSizes.map(size => <div key={size} className="gap-sm p-md flex items-center">
          <Chip size={size} shadow>
            Filter
          </Chip>
          <Chip size={size} shadow selected>
            Filter
          </Chip>
          <Chip size={size} shadow disabled>
            Filter
          </Chip>
          <Chip size={size} shadow selected disabled>
            Filter
          </Chip>
        </div>)}
    </div>
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [duration, setDuration] = useState(45);
    return <div className="gap-xs p-md flex">
        {durations.map(minutes => <Chip key={minutes} size="large" shadow selected={minutes === duration} onClick={() => setDuration(minutes)}>
            {minutes} min
          </Chip>)}
      </div>;
  }
}`,...v.parameters?.docs?.source}}},y=[`Playground`,`Variants`,`Sizes`,`Shadow`,`SingleChoice`]}))();export{p as Playground,g as Shadow,v as SingleChoice,h as Sizes,m as Variants,y as __namedExportsOrder,f as default};