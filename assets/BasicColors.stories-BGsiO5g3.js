import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Cl as n,Lc as r,Rc as i,cl as a,cr as o,lr as s,qc as c,t as l}from"./iframe-BPSGOnV8.js";import{n as u}from"./storybook-D_3Id4QN.js";import{C as d,N as f,O as p,S as m,T as h,b as g,t as _,w as v}from"./docs-DFx45w7N.js";var y,b,x,S,C,w;e((()=>{l(),r(),y=t(c(),1),b=t(n(),1),_(),x=a(),S={title:`Foundations/Colors/Color Primitives`,parameters:{a11y:{test:`off`},chromatic:{disableSnapshot:!0}}},C=()=>{let[e,t]=(0,b.useState)(`light`),n=p(i),r=()=>(0,x.jsx)(`div`,{className:m,children:(0,x.jsx)(`div`,{className:d,children:n.map(({group:t,items:n})=>(0,x.jsxs)(`section`,{className:v,children:[(0,x.jsx)(`h2`,{className:`typography-headline-03 text-text font-light capitalize`,children:t}),(0,x.jsxs)(`div`,{role:`row`,className:(0,y.default)(h,f),children:[(0,x.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Name`}),(0,x.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`CSS Token`}),(0,x.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`HEX value`}),(0,x.jsx)(`div`,{className:`typography-label-semibold text-text min-w-0 truncate font-semibold`,children:`Preview`})]}),(0,x.jsx)(`div`,{className:`flex flex-col gap-8`,role:`presentation`,children:n.map(({key:t,cssVar:n})=>(0,x.jsx)(g,{cssVar:n,previewTheme:e,tokenKey:t},t))})]},t))})});return(0,x.jsx)(`div`,{className:`text-text typography-body flex w-full min-w-0 flex-col gap-24`,children:(0,x.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-24`,children:[(0,x.jsx)(u,{title:`Color Primitives`,className:`px-[80px] pt-[80px] pb-[48px]`}),(0,x.jsxs)(`div`,{className:`basic-colors-tabs`,children:[(0,x.jsx)(`style`,{children:`
              .basic-colors-tabs > div > div:first-child {
                display: none !important;
              }
            `}),(0,x.jsxs)(s,{selectedId:e,onChange:e=>{(e===`light`||e===`dark`)&&t(e)},size:`md`,radius:`sharp`,withSpacing:!1,tabListClassName:`ml-[calc(80px-2*var(--spacing-16)+4px)] mr-[calc(80px-var(--spacing-16))]`,children:[(0,x.jsx)(o,{id:`light`,label:`Light mode`,children:(0,x.jsx)(`div`,{className:`-m-16 flex flex-col gap-16`,children:r()})}),(0,x.jsx)(o,{id:`dark`,label:`Dark mode`,children:(0,x.jsx)(`div`,{className:`-m-16 flex flex-col gap-16`,children:r()})})]})]})]})})},C.__docgenInfo={description:``,methods:[],displayName:`ColorPrimitives`},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  const [theme, setTheme] = useState<ThemeTabId>("light");
  const groups = groupPrimitiveEntries(primitives);
  const renderGroupSections = () => <div className={colorDocsGroupedPanelClassName}>
      <div className={colorDocsGroupedPanelInnerClassName}>
        {groups.map(({
        group,
        items
      }) => <section key={group} className={colorDocsGroupedSectionClassName}>
            <h2 className="typography-headline-03 text-text font-light capitalize">
              {group}
            </h2>
            <div role="row" className={cx(docsTableHeaderRowClassName, semanticTokenTableGridColsClassName)}>
              <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                Name
              </div>
              <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                CSS Token
              </div>
              <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                HEX value
              </div>
              <div className="typography-label-semibold text-text min-w-0 truncate font-semibold">
                Preview
              </div>
            </div>
            <div className="flex flex-col gap-8" role="presentation">
              {items.map(({
            key,
            cssVar
          }) => <BasicColorRow key={key} cssVar={cssVar} previewTheme={theme} tokenKey={key} />)}
            </div>
          </section>)}
      </div>
    </div>;
  return <div className="text-text typography-body flex w-full min-w-0 flex-col gap-24">
      <div className="flex min-w-0 flex-col gap-24">
        <StorybookHeader title="Color Primitives" className="px-[80px] pt-[80px] pb-[48px]" />
        <div className="basic-colors-tabs">
          <style>
            {\`
              .basic-colors-tabs > div > div:first-child {
                display: none !important;
              }
            \`}
          </style>
          <Tabs selectedId={theme} onChange={id => {
          if (id === "light" || id === "dark") {
            setTheme(id);
          }
        }} size="md" radius="sharp" withSpacing={false} tabListClassName="ml-[calc(80px-2*var(--spacing-16)+4px)] mr-[calc(80px-var(--spacing-16))]">
            <Tab id="light" label="Light mode">
              <div className="-m-16 flex flex-col gap-16">
                {renderGroupSections()}
              </div>
            </Tab>
            <Tab id="dark" label="Dark mode">
              <div className="-m-16 flex flex-col gap-16">
                {renderGroupSections()}
              </div>
            </Tab>
          </Tabs>
        </div>
      </div>
    </div>;
}`,...C.parameters?.docs?.source}}},w=[`ColorPrimitives`]}))();export{C as ColorPrimitives,w as __namedExportsOrder,S as default};