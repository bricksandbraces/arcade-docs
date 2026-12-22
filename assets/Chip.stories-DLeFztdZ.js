import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{aa as n,ia as r,ol as i,ra as a,t as o,xl as s}from"./iframe-D1G6KV8d.js";import{n as c,t as l}from"./figmaDesign-D2IpkIki.js";import{n as u,t as d}from"./figmaFrame-BKMCfi8G.js";function f(e,t){return e?`selected`:t?`inverse`:`default`}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{o(),p=t(s(),1),c(),u(),m=i(),h={title:`Components/Chip`,component:a,tags:[`autodocs`],parameters:{design:l(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=5437-7335`),docs:{description:{component:"Toggleable chip for picking one or more options. `inverse` draws unselected chips on the base background for use on a secondary surface. `size` is the height in px; 32, 40 and 48 match the small, medium and large Button. `pillWhenSelected` turns a rectangular chip into a pill while it is selected, `shadow` adds the subtle shadow inputs carry."}}},argTypes:{variant:{control:`inline-radio`,options:n},size:{control:`inline-radio`,options:r}},args:{children:`Filter`,selected:!1,inverse:!1,variant:`rectangular`,pillWhenSelected:!1,size:24,shadow:!1,disabled:!1}},g={render:e=>{let[t,n]=(0,p.useState)(e.selected??!1);return(0,m.jsx)(`div`,{className:e.inverse?`bg-background-secondary p-md rounded-md`:`p-md`,children:(0,m.jsx)(a,{...e,selected:t,onClick:()=>n(e=>!e)})})}},_={render:()=>(0,m.jsx)(`div`,{className:`gap-lg flex flex-col`,children:n.map(e=>(0,m.jsxs)(`div`,{className:`gap-lg flex`,children:[(0,m.jsxs)(`div`,{className:`gap-sm p-md flex items-start`,children:[(0,m.jsx)(a,{variant:e,children:`Filter`}),(0,m.jsx)(a,{variant:e,selected:!0,children:`Filter`}),(0,m.jsx)(a,{variant:e,disabled:!0,children:`Filter`}),(0,m.jsx)(a,{variant:e,selected:!0,disabled:!0,children:`Filter`})]}),(0,m.jsxs)(`div`,{className:`gap-sm bg-background-secondary p-md flex items-start rounded-md`,children:[(0,m.jsx)(a,{variant:e,inverse:!0,children:`Filter`}),(0,m.jsx)(a,{variant:e,inverse:!0,selected:!0,children:`Filter`}),(0,m.jsx)(a,{variant:e,inverse:!0,disabled:!0,children:`Filter`})]})]},e))})},v={render:()=>(0,m.jsx)(`div`,{className:`gap-lg flex flex-col`,children:r.map(e=>(0,m.jsx)(`div`,{className:`gap-lg flex flex-wrap`,children:n.map(t=>(0,m.jsxs)(`div`,{className:`gap-sm p-md flex flex-wrap items-center`,children:[(0,m.jsx)(a,{size:e,variant:t,children:`Filter`}),(0,m.jsx)(a,{size:e,variant:t,selected:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,variant:t,disabled:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,variant:t,selected:!0,disabled:!0,children:`Filter`})]},t))},e))})},y={render:()=>(0,m.jsx)(`div`,{className:`gap-lg flex flex-col`,children:r.map(e=>(0,m.jsxs)(`div`,{className:`gap-sm p-md flex flex-wrap items-center`,children:[(0,m.jsx)(a,{size:e,shadow:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,shadow:!0,selected:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,shadow:!0,disabled:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,shadow:!0,selected:!0,disabled:!0,children:`Filter`})]},e))})},b={render:()=>(0,m.jsx)(`div`,{className:`gap-lg flex flex-col`,children:r.map(e=>(0,m.jsxs)(`div`,{className:`gap-sm p-md flex flex-wrap items-center`,children:[(0,m.jsx)(a,{size:e,pillWhenSelected:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,pillWhenSelected:!0,selected:!0,children:`Filter`}),(0,m.jsx)(a,{size:e,pillWhenSelected:!0,selected:!0,disabled:!0,children:`Filter`})]},e))})},x=[30,45,50,60,90],S={render:()=>{let[e,t]=(0,p.useState)(45);return(0,m.jsx)(`div`,{className:`gap-xs p-md flex flex-wrap`,children:x.map(n=>(0,m.jsxs)(a,{size:32,inverse:!0,shadow:!0,pillWhenSelected:!0,selected:n===e,onClick:()=>t(n),children:[n,` min`]},n))})}},C={24:57,32:57,40:65,48:65},w=20,T={"24/rectangular/default":`5437:7348`,"24/rectangular/inverse":`6117:2`,"24/rectangular/selected":`5437:7336`,"24/rectangular-pill/selected":`6763:90`,"24/rounded/default":`5438:7598`,"24/rounded/inverse":`6117:4`,"24/rounded/selected":`5438:7586`,"32/rectangular/default":`6763:136`,"32/rectangular/inverse":`6763:139`,"32/rectangular/selected":`6763:142`,"32/rectangular-pill/selected":`6763:194`,"32/rounded/default":`6763:240`,"32/rounded/inverse":`6763:243`,"32/rounded/selected":`6763:246`,"40/rectangular/default":`6720:98`,"40/rectangular/inverse":`6720:124`,"40/rectangular/selected":`6763:292`,"40/rectangular-pill/selected":`6720:74`,"40/rounded/default":`6720:100`,"40/rounded/inverse":`6720:126`,"40/rounded/selected":`6720:77`,"48/rectangular/default":`6763:344`,"48/rectangular/inverse":`6763:347`,"48/rectangular/selected":`6763:350`,"48/rectangular-pill/selected":`6763:402`,"48/rounded/default":`6763:448`,"48/rounded/inverse":`6763:451`,"48/rounded/selected":`6763:454`},E={render:({size:e=24,variant:t=`rectangular`,selected:n=!1,inverse:r=!1,pillWhenSelected:i=!1})=>(0,m.jsx)(d,{node:T[`${e}/${t===`rectangular`&&i&&n?`rectangular-pill`:t}/${f(n,r)}`],width:C[e]+(n?w:0),height:e,className:`flex items-start`,children:(0,m.jsx)(a,{size:e,variant:t,selected:n,inverse:r,pillWhenSelected:i,children:`Filter`})})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [selected, setSelected] = useState(args.selected ?? false);
    return <div className={args.inverse ? "bg-background-secondary p-md rounded-md" : "p-md"}>
        <Chip {...args} selected={selected} onClick={() => setSelected(prev => !prev)} />
      </div>;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipSizes.map(size => <div key={size} className="gap-lg flex flex-wrap">
          {ChipVariants.map(variant => <div key={variant} className="gap-sm p-md flex flex-wrap items-center">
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipSizes.map(size => <div key={size} className="gap-sm p-md flex flex-wrap items-center">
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div className="gap-lg flex flex-col">
      {ChipSizes.map(size => <div key={size} className="gap-sm p-md flex flex-wrap items-center">
          <Chip size={size} pillWhenSelected>
            Filter
          </Chip>
          <Chip size={size} pillWhenSelected selected>
            Filter
          </Chip>
          <Chip size={size} pillWhenSelected selected disabled>
            Filter
          </Chip>
        </div>)}
    </div>
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [duration, setDuration] = useState(45);
    return <div className="gap-xs p-md flex flex-wrap">
        {durations.map(minutes => <Chip key={minutes} size={32} inverse shadow pillWhenSelected selected={minutes === duration} onClick={() => setDuration(minutes)}>
            {minutes} min
          </Chip>)}
      </div>;
  }
}`,...S.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: ({
    size = 24,
    variant = "rectangular",
    selected = false,
    inverse = false,
    pillWhenSelected = false
  }) => {
    const kind = variant === "rectangular" && pillWhenSelected && selected ? "rectangular-pill" : variant;
    return <FigmaFrame node={figmaNodes[\`\${size}/\${kind}/\${resolveFigmaTone(selected, inverse)}\`]} width={figmaWidths[size] + (selected ? figmaCheckWidth : 0)} height={size} className="flex items-start">
        <Chip size={size} variant={variant} selected={selected} inverse={inverse} pillWhenSelected={pillWhenSelected}>
          Filter
        </Chip>
      </FigmaFrame>;
  }
}`,...E.parameters?.docs?.source},description:{story:"Mirrors one enabled Figma variant 1:1 for `scripts/figma-pixel-diff.mjs`.",...E.parameters?.docs?.description}}},D=[`Playground`,`Variants`,`Sizes`,`Shadow`,`PillWhenSelected`,`SingleChoice`,`FigmaSpec`]}))();export{E as FigmaSpec,b as PillWhenSelected,g as Playground,y as Shadow,S as SingleChoice,v as Sizes,_ as Variants,D as __namedExportsOrder,h as default};