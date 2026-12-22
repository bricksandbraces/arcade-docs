import{n as e}from"./chunk-jRWAZmH_.js";import{Es as t,Is as n,Lo as r,Ns as i,Rs as a,Ts as o,Yo as s,al as c,as as l,bs as u,d,jo as f,l as p,nc as m,no as h,rc as g,t as _,tc as v,ts as y,u as b,vs as x,xo as S,ys as C}from"./iframe-DF8M7tSO.js";import{n as w,t as T}from"./figmaDesign-D2IpkIki.js";var E,D,O,k,A;e((()=>{_(),S(),w(),E=c(),D={title:`Components/ContextMenu`,component:p,tags:[`autodocs`],argTypes:{size:{control:`inline-radio`,options:b}},args:{size:`medium`},parameters:{design:T(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=3861-205`),layout:`centered`,docs:{description:{component:["Right-click menu attached to a trigger surface. Compose entries with `ContextMenuListItem` (optionally nested via `submenu`) and `Divider` for grouping.",``,"Breaking change from earlier versions: `ContextMenuList` was removed - compose items directly as `ContextMenu` children."].join(`
`)}}}},O=`select-none rounded-md border border-dashed border-border p-xlg text-center text-text typography-body-small`,k={render:e=>(0,E.jsxs)(p,{size:e.size,ariaLabel:`File actions`,trigger:(0,E.jsx)(`div`,{className:O,children:`Right-click anywhere in this area`}),children:[(0,E.jsx)(d,{label:`Cut`,shortcut:`⌘X`,IconLeft:i,onClick:()=>console.log(`Cut`)}),(0,E.jsx)(d,{label:`Copy`,shortcut:`⌘C`,IconLeft:n,onClick:()=>console.log(`Copy`)}),(0,E.jsx)(d,{label:`Paste`,shortcut:`⌘V`,IconLeft:a,onClick:()=>console.log(`Paste`)}),(0,E.jsx)(h,{}),(0,E.jsx)(d,{label:`Edit`,shortcut:`⌘E`,IconLeft:o,onClick:()=>console.log(`Edit`)}),(0,E.jsx)(d,{label:`Share`,IconLeft:r,submenu:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{label:`Email`,IconLeft:y,submenu:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{label:`New message`,IconLeft:y}),(0,E.jsx)(d,{label:`Reply to thread`,IconLeft:s})]})}),(0,E.jsx)(d,{label:`Copy link`,IconLeft:l,submenu:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{label:`Full URL`,IconLeft:l}),(0,E.jsx)(d,{label:`Short URL`,IconLeft:l})]})}),(0,E.jsx)(d,{label:`Social`,IconLeft:r,submenu:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{label:`Post to X`,IconLeft:v}),(0,E.jsx)(d,{label:`Share on LinkedIn`,IconLeft:m}),(0,E.jsx)(d,{label:`Share on Facebook`,IconLeft:g})]})})]})}),(0,E.jsx)(d,{label:`Download`,IconLeft:t,submenu:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(d,{label:`As PDF`,IconLeft:C}),(0,E.jsx)(d,{label:`As PNG`,IconLeft:x}),(0,E.jsx)(d,{label:`As CSV`,IconLeft:u})]})}),(0,E.jsx)(h,{}),(0,E.jsx)(d,{label:`Delete`,kind:`danger`,shortcut:`⌫`,IconLeft:f,onClick:()=>console.log(`Delete`)})]})},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <ContextMenu size={args.size} ariaLabel="File actions" trigger={<div className={targetClasses}>Right-click anywhere in this area</div>}>
      <ContextMenuListItem label="Cut" shortcut="⌘X" IconLeft={IconCut} onClick={() => console.log("Cut")} />
      <ContextMenuListItem label="Copy" shortcut="⌘C" IconLeft={IconCopy} onClick={() => console.log("Copy")} />
      <ContextMenuListItem label="Paste" shortcut="⌘V" IconLeft={IconClipboard} onClick={() => console.log("Paste")} />
      <Divider />
      <ContextMenuListItem label="Edit" shortcut="⌘E" IconLeft={IconEdit} onClick={() => console.log("Edit")} />
      <ContextMenuListItem label="Share" IconLeft={IconShare} submenu={<>
            <ContextMenuListItem label="Email" IconLeft={IconMail} submenu={<>
                  <ContextMenuListItem label="New message" IconLeft={IconMail} />
                  <ContextMenuListItem label="Reply to thread" IconLeft={IconMessages} />
                </>} />
            <ContextMenuListItem label="Copy link" IconLeft={IconLink} submenu={<>
                  <ContextMenuListItem label="Full URL" IconLeft={IconLink} />
                  <ContextMenuListItem label="Short URL" IconLeft={IconLink} />
                </>} />
            <ContextMenuListItem label="Social" IconLeft={IconShare} submenu={<>
                  <ContextMenuListItem label="Post to X" IconLeft={IconBrandX} />
                  <ContextMenuListItem label="Share on LinkedIn" IconLeft={IconBrandLinkedin} />
                  <ContextMenuListItem label="Share on Facebook" IconLeft={IconBrandFacebook} />
                </>} />
          </>} />
      <ContextMenuListItem label="Download" IconLeft={IconDownload} submenu={<>
            <ContextMenuListItem label="As PDF" IconLeft={IconFileTypePdf} />
            <ContextMenuListItem label="As PNG" IconLeft={IconFileTypePng} />
            <ContextMenuListItem label="As CSV" IconLeft={IconFileTypeCsv} />
          </>} />
      <Divider />
      <ContextMenuListItem label="Delete" kind="danger" shortcut="⌫" IconLeft={IconTrash} onClick={() => console.log("Delete")} />
    </ContextMenu>
}`,...k.parameters?.docs?.source}}},A=[`Playground`]}))();export{k as Playground,A as __namedExportsOrder,D as default};