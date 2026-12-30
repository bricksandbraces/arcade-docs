import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{Co as n,Kc as r,Ri as i,sl as a,t as o,wo as s}from"./iframe-CcZbdrl4.js";import{i as c,n as l}from"./storybook-BcFLxXpL.js";import{A as u,C as d,M as f,S as p,_ as m,j as h,t as g,w as _}from"./docs-COFakZM5.js";var v,y,b,x,S,C;e((()=>{n(),o(),v=t(r(),1),g(),y=a(),b={title:`Foundations/Icons`,parameters:{a11y:{test:`off`},chromatic:{disableSnapshot:!0}}},x=`grid w-[length:calc(100%+2*var(--spacing-32))] min-w-0 grid-cols-4 gap-8 pt-[20px]`,S=()=>{let e=Object.entries(s).filter(([e])=>e.startsWith(`Icon`));return(0,y.jsx)(`div`,{className:`text-text typography-body flex w-full min-w-0 flex-col gap-24`,children:(0,y.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-24`,children:[(0,y.jsx)(l,{title:`Icons`,className:`px-[80px] pt-[80px] pb-[48px]`}),(0,y.jsx)(`div`,{className:`p-16`,children:(0,y.jsx)(`div`,{className:`-m-16 flex flex-col gap-16`,children:(0,y.jsx)(`div`,{className:p,children:(0,y.jsx)(`div`,{className:d,children:(0,y.jsxs)(`section`,{className:_,children:[(0,y.jsxs)(`div`,{className:`flex min-h-0 flex-col gap-8`,children:[(0,y.jsx)(`h2`,{className:`typography-headline-03 text-text m-0 font-light`,children:`Tabler icons`}),(0,y.jsxs)(`p`,{className:`typography-body text-text m-0`,children:[`Icons from`,` `,(0,y.jsx)(i,{href:m,inline:!0,label:`@tabler/icons-react`,size:`lg`}),`.`]})]}),(0,y.jsx)(`div`,{className:(0,v.default)(x,`-mx-32`),children:e.map(([e,t])=>(0,y.jsxs)(`div`,{className:u,children:[(0,y.jsx)(`div`,{className:f,children:(0,y.jsx)(t,{size:48,className:`text-text shrink-0`,"aria-hidden":!0})}),(0,y.jsx)(`div`,{className:h,children:(0,y.jsx)(c,{text:e,className:`max-w-full`})})]},e))})]})})})})})]})})},S.__docgenInfo={description:``,methods:[],displayName:`Icons`},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
  const icons = Object.entries(tablerIcons).filter(([name]) => name.startsWith("Icon"));
  return <div className="text-text typography-body flex w-full min-w-0 flex-col gap-24">
      <div className="flex min-w-0 flex-col gap-24">
        <StorybookHeader title="Icons" className="px-[80px] pt-[80px] pb-[48px]" />
        <div className="p-16">
          <div className="-m-16 flex flex-col gap-16">
            <div className={colorDocsGroupedPanelClassName}>
              <div className={colorDocsGroupedPanelInnerClassName}>
                <section className={colorDocsGroupedSectionClassName}>
                  <div className="flex min-h-0 flex-col gap-8">
                    <h2 className="typography-headline-03 text-text m-0 font-light">
                      Tabler icons
                    </h2>
                    <p className="typography-body text-text m-0">
                      Icons from{" "}
                      <Link href={tablerIconsReactDocumentationHref} inline label="@tabler/icons-react" size="lg" />
                      .
                    </p>
                  </div>
                  <div className={cx(iconGridClassName, "-mx-32")}>
                    {icons.map(([name, Icon]) => {
                    const IconComponent = Icon as ElementType;
                    return <div key={name} className={iconDocCardClassName}>
                          <div className={iconDocCardIconSlotClassName}>
                            <IconComponent size={48} className="text-text shrink-0" aria-hidden />
                          </div>
                          <div className={iconDocCardCodeSlotClassName}>
                            <StorybookInlineCode text={name} className="max-w-full" />
                          </div>
                        </div>;
                  })}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}`,...S.parameters?.docs?.source}}},C=[`Icons`]}))();export{S as Icons,C as __namedExportsOrder,b as default};