import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Gc as n,Kc as r,cl as i,qc as a}from"./iframe-BPSGOnV8.js";import{T as o,a as s,l as c,m as l,o as u,t as d,w as f}from"./docs-DFx45w7N.js";var p,m,h,g,_;e((()=>{r(),p=t(a(),1),d(),m=i(),h={title:`Foundations/Sizes/Border`,parameters:{a11y:{test:`off`},chromatic:{disableSnapshot:!0}}},g=()=>{let e=c(n);return(0,m.jsx)(u,{title:`Border`,children:(0,m.jsxs)(`section`,{className:f,children:[(0,m.jsxs)(`div`,{role:`row`,className:(0,p.default)(o,l),children:[(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Token`}),(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Size`}),(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Preview`})]}),(0,m.jsx)(`div`,{className:`flex flex-col gap-8`,role:`presentation`,children:e.map(e=>(0,m.jsx)(s,{cssVar:e.cssVar,previewKind:`border`,value:e.value},e.key))})]})})},g.__docgenInfo={description:``,methods:[],displayName:`Border`},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const rows = getBorderRows(borders);
  return <SizeDocsShell title="Border">
      <section className={colorDocsGroupedSectionClassName}>
        <div role="row" className={cx(docsTableHeaderRowClassName, sizeDocsTableGridColsClassName)}>
          <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
            Token
          </div>
          <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
            Size
          </div>
          <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
            Preview
          </div>
        </div>
        <div className="flex flex-col gap-8" role="presentation">
          {rows.map(row => <SizeTokenRow key={row.key} cssVar={row.cssVar} previewKind="border" value={row.value} />)}
        </div>
      </section>
    </SizeDocsShell>;
}`,...g.parameters?.docs?.source}}},_=[`Border`]}))();export{g as Border,_ as __namedExportsOrder,h as default};