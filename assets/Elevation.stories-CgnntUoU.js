import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Kc as n,sl as r}from"./iframe-CcZbdrl4.js";import{n as i}from"./storybook-BcFLxXpL.js";import{C as a,E as o,S as s,T as c,g as l,t as u,v as d,w as f}from"./docs-COFakZM5.js";var p,m,h,g,_;e((()=>{p=t(n(),1),u(),m=r(),h={title:`Foundations/Elevation`,parameters:{a11y:{test:`off`},chromatic:{disableSnapshot:!0}}},g=()=>{let e=l();return(0,m.jsx)(`div`,{className:`text-text typography-body flex w-full min-w-0 flex-col gap-24`,children:(0,m.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-24`,children:[(0,m.jsx)(i,{title:`Elevation`,className:`px-[80px] pt-[80px] pb-[48px]`}),(0,m.jsx)(`div`,{className:`p-16`,children:(0,m.jsx)(`div`,{className:`-m-16 flex flex-col gap-16`,children:(0,m.jsx)(`div`,{className:s,children:(0,m.jsx)(`div`,{className:a,children:(0,m.jsxs)(`section`,{className:f,children:[(0,m.jsxs)(`div`,{role:`row`,className:(0,p.default)(c,o),children:[(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Name`}),(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`CSS Token`}),(0,m.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Preview`})]}),(0,m.jsx)(`div`,{className:`flex flex-col gap-8`,role:`presentation`,children:e.map(e=>(0,m.jsx)(d,{cssToken:e.cssToken,name:e.name,previewClassName:e.previewClassName},e.name))})]})})})})})]})})},g.__docgenInfo={description:``,methods:[],displayName:`Elevation`},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const rows = getEffectDocRows();
  return <div className="text-text typography-body flex w-full min-w-0 flex-col gap-24">
      <div className="flex min-w-0 flex-col gap-24">
        <StorybookHeader title="Elevation" className="px-[80px] pt-[80px] pb-[48px]" />
        <div className="p-16">
          <div className="-m-16 flex flex-col gap-16">
            <div className={colorDocsGroupedPanelClassName}>
              <div className={colorDocsGroupedPanelInnerClassName}>
                <section className={colorDocsGroupedSectionClassName}>
                  <div role="row" className={cx(docsTableHeaderRowClassName, effectDocsTableGridColsClassName)}>
                    <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                      Name
                    </div>
                    <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                      CSS Token
                    </div>
                    <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                      Preview
                    </div>
                  </div>
                  <div className="flex flex-col gap-8" role="presentation">
                    {rows.map(row => <EffectRow key={row.name} cssToken={row.cssToken} name={row.name} previewClassName={row.previewClassName} />)}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}`,...g.parameters?.docs?.source}}},_=[`Elevation`]}))();export{g as Elevation,_ as __namedExportsOrder,h as default};