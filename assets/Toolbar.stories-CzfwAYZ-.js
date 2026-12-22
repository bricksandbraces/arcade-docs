import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{As as n,Co as r,Mn as i,Os as a,Ts as o,Xs as s,Ya as c,Yc as l,ic as u,jn as d,mo as f,na as p,rc as m,rs as h,t as g,ul as _}from"./iframe-CLWlUA5V.js";import{n as v,t as y}from"./figmaDesign-D2IpkIki.js";var b,x,S,C,w,T,E;e((()=>{g(),f(),b=t(_(),1),v(),x=l(),S={title:`Components/Toolbar`,component:i,tags:[`autodocs`],parameters:{design:y(`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System`),layout:`centered`,docs:{description:{component:`Compact row of icon buttons grouped with optional dividers. Use for editors and canvases where many quick actions share one bar.`}}}},C={parameters:{controls:{disable:!0}},render:()=>(0,x.jsxs)(i,{children:[(0,x.jsx)(d,{"aria-label":`Undo`,children:(0,x.jsx)(u,{size:16})}),(0,x.jsx)(d,{disabled:!0,"aria-label":`Redo`,children:(0,x.jsx)(m,{size:16})}),(0,x.jsx)(c,{orientation:`vertical`}),(0,x.jsx)(d,{"aria-label":`Cut`,children:(0,x.jsx)(o,{size:16})}),(0,x.jsx)(d,{"aria-label":`Copy`,children:(0,x.jsx)(a,{size:16})}),(0,x.jsx)(d,{disabled:!0,"aria-label":`Paste`,children:(0,x.jsx)(n,{size:16})}),(0,x.jsx)(c,{orientation:`vertical`}),(0,x.jsx)(d,{selected:!0,"aria-label":`Bold`,children:(0,x.jsx)(s,{size:16})}),(0,x.jsx)(d,{selected:!0,"aria-label":`Italic`,children:(0,x.jsx)(h,{size:16})}),(0,x.jsx)(d,{"aria-label":`Underline`,children:(0,x.jsx)(r,{size:16})})]})},w={parameters:{controls:{disable:!0}},render:function(){let[e,t]=(0,b.useState)(`hk-grotesk`);return(0,x.jsxs)(i,{className:`flex-wrap`,children:[(0,x.jsx)(p,{title:`Font`,size:`small`,inline:!0,reserveInlineNotificationHeight:!1,value:e,onChange:t,items:[{label:`HK Grotesk`,value:`hk-grotesk`,style:{fontFamily:`"HK Grotesk", sans-serif`}},{label:`DM Mono`,value:`dm-mono`,style:{fontFamily:`"DM Mono", monospace`}},{label:`Red Hat Mono`,value:`red-hat-mono`,style:{fontFamily:`"Red Hat Mono", monospace`}}]}),(0,x.jsx)(c,{orientation:`vertical`}),(0,x.jsx)(d,{"aria-label":`Undo`,children:(0,x.jsx)(u,{size:16})}),(0,x.jsx)(d,{disabled:!0,"aria-label":`Redo`,children:(0,x.jsx)(m,{size:16})}),(0,x.jsx)(c,{orientation:`vertical`}),(0,x.jsx)(d,{"aria-label":`Cut`,children:(0,x.jsx)(o,{size:16})}),(0,x.jsx)(d,{"aria-label":`Copy`,children:(0,x.jsx)(a,{size:16})}),(0,x.jsx)(d,{disabled:!0,"aria-label":`Paste`,children:(0,x.jsx)(n,{size:16})}),(0,x.jsx)(c,{orientation:`vertical`}),(0,x.jsx)(d,{selected:!0,"aria-label":`Bold`,children:(0,x.jsx)(s,{size:16})}),(0,x.jsx)(d,{selected:!0,"aria-label":`Italic`,children:(0,x.jsx)(h,{size:16})}),(0,x.jsx)(d,{"aria-label":`Underline`,children:(0,x.jsx)(r,{size:16})})]})}},T=C,C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Toolbar>
      <ToolbarItem aria-label="Undo">
        <IconArrowBackUp size={16} />
      </ToolbarItem>
      <ToolbarItem disabled aria-label="Redo">
        <IconArrowForwardUp size={16} />
      </ToolbarItem>
      <Divider orientation="vertical" />
      <ToolbarItem aria-label="Cut">
        <IconCut size={16} />
      </ToolbarItem>
      <ToolbarItem aria-label="Copy">
        <IconCopy size={16} />
      </ToolbarItem>
      <ToolbarItem disabled aria-label="Paste">
        <IconClipboard size={16} />
      </ToolbarItem>
      <Divider orientation="vertical" />
      <ToolbarItem selected aria-label="Bold">
        <IconBold size={16} />
      </ToolbarItem>
      <ToolbarItem selected aria-label="Italic">
        <IconItalic size={16} />
      </ToolbarItem>
      <ToolbarItem aria-label="Underline">
        <IconUnderline size={16} />
      </ToolbarItem>
    </Toolbar>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function FontMenuToolbar() {
    const [font, setFont] = useState<string | null>("hk-grotesk");
    const fontItems = [{
      label: "HK Grotesk",
      value: "hk-grotesk",
      style: {
        fontFamily: '"HK Grotesk", sans-serif'
      }
    }, {
      label: "DM Mono",
      value: "dm-mono",
      style: {
        fontFamily: '"DM Mono", monospace'
      }
    }, {
      label: "Red Hat Mono",
      value: "red-hat-mono",
      style: {
        fontFamily: '"Red Hat Mono", monospace'
      }
    }];
    return <Toolbar className="flex-wrap">
        <Dropdown title="Font" size="small" inline reserveInlineNotificationHeight={false} value={font} onChange={setFont} items={fontItems} />
        <Divider orientation="vertical" />
        <ToolbarItem aria-label="Undo">
          <IconArrowBackUp size={16} />
        </ToolbarItem>
        <ToolbarItem disabled aria-label="Redo">
          <IconArrowForwardUp size={16} />
        </ToolbarItem>
        <Divider orientation="vertical" />
        <ToolbarItem aria-label="Cut">
          <IconCut size={16} />
        </ToolbarItem>
        <ToolbarItem aria-label="Copy">
          <IconCopy size={16} />
        </ToolbarItem>
        <ToolbarItem disabled aria-label="Paste">
          <IconClipboard size={16} />
        </ToolbarItem>
        <Divider orientation="vertical" />
        <ToolbarItem selected aria-label="Bold">
          <IconBold size={16} />
        </ToolbarItem>
        <ToolbarItem selected aria-label="Italic">
          <IconItalic size={16} />
        </ToolbarItem>
        <ToolbarItem aria-label="Underline">
          <IconUnderline size={16} />
        </ToolbarItem>
      </Toolbar>;
  }
}`,...w.parameters?.docs?.source},description:{story:"Font dropdown: each item uses inline `style` so fonts apply regardless of Tailwind JIT scanning.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`Overview`,...T.parameters?.docs?.source}}},E=[`Overview`,`WithFontMenu`,`Playground`]}))();export{C as Overview,T as Playground,w as WithFontMenu,E as __namedExportsOrder,S as default};