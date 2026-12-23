import{n as e,o as t}from"./chunk-jRWAZmH_.js";import{As as n,Bo as r,Co as i,Gr as a,Jr as o,Nn as s,Rr as c,Sc as l,Sl as u,Ur as d,Ws as f,Yr as p,it as m,ja as h,ns as g,nt as _,ot as v,sl as y,t as b,tt as x,uc as S,ut as C,ys as w}from"./iframe-CWB_tZDO.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;e((()=>{b(),i(),T=t(u(),1),E=y(),D={title:`Components/AppShell`,component:x,tags:[`autodocs`],argTypes:{mobileWorkspaceInset:{control:`radio`,options:[`inset`,`flush`],description:`Below md (640px): inset = 4px left/right/bottom; flush = 0px.`}},parameters:{layout:`fullscreen`,backgrounds:{default:`background-app`},docs:{description:{component:"Top-level application layout. Compound API mirrors Carbon's UI Shell: `AppShell.Header` spans the full width and carries the logo, `AppShell.SideNav` sits below it on the left, next to `AppShell.Content` (optional desktop L2 + main stack) with `AppShell.Main`. Plus `AppShell.SkipLink` and `AppShell.NavItem` for rail/drawer. Subscription / role gating via `allowedPaths`."}}}},O=[{path:`/studios`,icon:g,label:`Studios`},{path:`/workouts`,icon:S,label:`Workouts`},{path:`/devices`,icon:n,label:`Devices`},{path:`/settings`,icon:r,label:`Settings`}],k=e=>`/arcade-docs/assets/${e}`,A=(0,E.jsx)(`img`,{src:`https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80`,alt:``,className:`size-full object-cover object-top`}),j=()=>(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`img`,{src:k(`logo_default-dark.svg`),alt:``,className:`h-[20px] w-auto max-w-full dark:hidden`}),(0,E.jsx)(`img`,{src:k(`logo_default-light.svg`),alt:``,className:`hidden h-[20px] w-auto max-w-full dark:block`})]}),M=()=>(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`img`,{src:k(`logo_small-dark.svg`),alt:``,className:`size-[20px] dark:hidden`}),(0,E.jsx)(`img`,{src:k(`logo_small-light.svg`),alt:``,className:`hidden size-[20px] dark:block`})]}),N={logo:(0,E.jsx)(j,{}),logoHref:`#`,logoLinkLabel:`Home`},P=(0,E.jsx)(_,{href:`#`,children:(0,E.jsx)(j,{})}),F=()=>(0,E.jsxs)(`div`,{className:`gap-xs flex items-center`,children:[(0,E.jsx)(h,{size:`small`,name:`Ada Lovelace`}),(0,E.jsx)(l,{kind:`ghost`,size:`medium`,variant:`rounded`,IconLeft:f,"aria-label":`Open user menu`})]}),I=(0,E.jsx)(`div`,{className:`px-2xlg pb-2xlg`,children:(0,E.jsxs)(`p`,{className:`typography-body text-text-label`,children:[`Body copy scrolls inside `,(0,E.jsx)(`code`,{className:`text-text`,children:`AppShell.Main`}),`. The rail (desktop) and the drawer (mobile) share the same`,` `,(0,E.jsx)(`code`,{className:`text-text`,children:`AppShell.NavItem`}),` children - try the mobile viewport to open the drawer.`]})}),L=({selectedPath:e})=>O.map(t=>(0,E.jsx)(x.NavItem,{path:t.path,icon:t.icon,label:t.label,selected:e===t.path},t.path)),R=()=>{let[e,t]=T.useState(`/studios`),n=O.find(t=>t.path===e)?.label??`Page`;return(0,E.jsxs)(x,{defaultRailExpanded:!1,children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme`,showBackButton:!1,linkGroupOne:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(C,{onClick:()=>{},children:`Report issue`}),(0,E.jsx)(C,{onClick:()=>{},children:`Request feature`})]}),actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:O.map(n=>(0,E.jsx)(x.NavItem,{path:n.path,icon:n.icon,label:n.label,selected:e===n.path,onClick:()=>t(n.path)},n.path))}),(0,E.jsx)(x.Content,{children:(0,E.jsxs)(x.Main,{contentKey:e,children:[(0,E.jsx)(c,{variant:`gradient`,title:n,description:`Overview for the selected section. Switch routes in the rail or drawer to update this hero.`,image:A,actionBleed:`small`,action:(0,E.jsx)(l,{kind:`secondary`,variant:`rounded`,label:`Add new`})}),I]})})]})},z={render:()=>(0,E.jsx)(R,{})},B={render:()=>(0,E.jsxs)(x,{children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{title:`Acme`,showBackButton:!1,logo:(0,E.jsx)(M,{}),logoSize:`small`,logoHref:`#`,logoLinkLabel:`Home`,actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:(0,E.jsx)(L,{selectedPath:`/studios`})}),(0,E.jsx)(x.Content,{children:(0,E.jsx)(x.Main,{children:(0,E.jsx)(`div`,{className:`pt-2xlg`,children:I})})})]})},V={render:()=>(0,E.jsxs)(x,{allowedPaths:[`/settings`],children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme - billing required`,showBackButton:!1,actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:(0,E.jsx)(L,{selectedPath:`/settings`})}),(0,E.jsx)(x.Content,{children:(0,E.jsxs)(x.Main,{children:[(0,E.jsx)(c,{variant:`none`,title:`Only /settings is reachable`,description:`Navigation is gated with allowedPaths - other routes are hidden from the rail and drawer.`,actionBleed:`small`,action:(0,E.jsx)(l,{kind:`primary`,variant:`rounded`,label:`Manage billing`})}),I]})})]})},H={render:()=>(0,E.jsxs)(x,{defaultRailExpanded:!0,children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme`,showBackButton:!1,actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:(0,E.jsx)(L,{selectedPath:`/studios`})}),(0,E.jsx)(x.Content,{children:(0,E.jsxs)(x.Main,{children:[(0,E.jsx)(c,{variant:`progressiveBlur`,title:`Studios - with in-page filter influencer`,description:`PageHead sits full-bleed above the grid row. The filter rail is a second influencer inside GridWrapper.`,image:A,actionBleed:`small`,action:(0,E.jsx)(l,{kind:`secondary`,variant:`rounded`,label:`Add studio`})}),(0,E.jsxs)(o,{className:`py-2xlg`,mode:`fullwidth`,children:[(0,E.jsx)(a,{children:(0,E.jsxs)(`aside`,{className:`bg-background-secondary p-md gap-sm flex w-[240px] flex-col rounded-md`,children:[(0,E.jsxs)(`div`,{className:`gap-xs flex items-center`,children:[(0,E.jsx)(w,{size:16}),(0,E.jsx)(`span`,{className:`text-sm font-medium`,children:`Filters`})]}),(0,E.jsx)(l,{kind:`secondary`,size:`small`,label:`By location`}),(0,E.jsx)(l,{kind:`secondary`,size:`small`,label:`By status`})]})}),(0,E.jsx)(d,{children:(0,E.jsx)(p,{sm:4,md:8,lg:16,children:I})})]})]})})]})},U=()=>{let[e,t]=T.useState(!1);return(0,E.jsxs)(x,{defaultRailExpanded:!0,l2Open:e,onL2OpenChange:t,children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme`,showBackButton:!1,linkGroupOne:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(C,{onClick:()=>{},children:`Report issue`}),(0,E.jsx)(C,{onClick:()=>{},children:`Request feature`})]}),actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:(0,E.jsx)(L,{selectedPath:`/studios`})}),(0,E.jsx)(x.Content,{l2:(0,E.jsxs)(v,{ariaLabel:`Studios section`,children:[(0,E.jsx)(m,{title:`Members`,selected:!0}),(0,E.jsx)(m,{title:`Schedules`}),(0,E.jsx)(m,{title:`Billing`})]}),children:(0,E.jsx)(x.Main,{children:(0,E.jsxs)(`div`,{className:`p-2xlg`,children:[(0,E.jsx)(`h1`,{className:`mb-md text-2xl font-semibold`,children:`Desktop L2 stack`}),(0,E.jsxs)(`p`,{className:`text-text-label mb-lg max-w-prose`,children:[`Matches the App Shell template: container 1 (L2 surface) at z-10, L2 at z-11, main chrome at z-20. Toggle to slide the main panel and reveal L2 (`,(0,E.jsx)(`a`,{className:`text-text-link underline`,href:`https://www.figma.com/design/xkNZGbjGlGt3gFpuMWrdge/Arcade-Design-System?node-id=5007-3488`,target:`_blank`,rel:`noreferrer`,children:`Figma`}),`).`]}),(0,E.jsx)(l,{kind:`secondary`,size:`medium`,label:e?`Cover L2`:`Reveal L2`,onClick:()=>t(!e)})]})})})]})},W={render:()=>(0,E.jsx)(U,{})},G=()=>{let[e,t]=T.useState(`/studios`),[n,r]=T.useState(!0),[i,a]=T.useState(`members`),o=e===`/studios`;return(0,E.jsxs)(x,{defaultRailExpanded:!0,l2Open:o?n:!1,onL2OpenChange:r,children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme`,showBackButton:!1,actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.SideNav,{drawerLogo:P,children:O.map(n=>(0,E.jsx)(x.NavItem,{path:n.path,icon:n.icon,label:n.label,selected:e===n.path,onClick:()=>t(n.path)},n.path))}),(0,E.jsx)(x.Content,{l2:o?(0,E.jsxs)(v,{ariaLabel:`Studios`,children:[(0,E.jsx)(m,{title:`Members`,selected:i===`members`,onClick:()=>a(`members`)}),(0,E.jsx)(m,{title:`Schedules`,selected:i===`schedules`,onClick:()=>a(`schedules`)}),(0,E.jsx)(m,{title:`Billing`,selected:i===`billing`,onClick:()=>a(`billing`)}),(0,E.jsx)(m,{title:`Integrations`,selected:i===`integrations`,onClick:()=>a(`integrations`)})]}):void 0,children:(0,E.jsx)(x.Main,{contentKey:`${e}:${i}`,children:(0,E.jsxs)(`div`,{className:`p-2xlg`,children:[(0,E.jsx)(`h1`,{className:`mb-md text-2xl font-semibold`,children:O.find(t=>t.path===e)?.label??`App`}),(0,E.jsx)(`p`,{className:`text-text-label mb-lg max-w-prose`,children:o?`L2 lists studio sub-pages. On desktop, use the control below to slide the main panel and show how L2 sits under the chrome stack.`:`Pick **Studios** in the rail to mount L2 navigation next to the main area.`}),o&&(0,E.jsx)(l,{kind:`secondary`,size:`medium`,label:n?`Cover L2`:`Reveal L2`,onClick:()=>r(!n)})]})})})]})},K={render:()=>(0,E.jsx)(G,{})},q=e=>(0,E.jsxs)(x,{mobileWorkspaceInset:e,children:[(0,E.jsx)(x.SkipLink,{}),(0,E.jsx)(x.Header,{children:(0,E.jsx)(s,{...N,title:`Acme`,showBackButton:!1,linkGroupOne:(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(C,{onClick:()=>{},children:`Report issue`}),(0,E.jsx)(C,{onClick:()=>{},children:`Request feature`})]}),actions:(0,E.jsx)(F,{})})}),(0,E.jsx)(x.Content,{children:(0,E.jsxs)(x.Main,{children:[(0,E.jsx)(c,{variant:`gradient`,title:`No primary navigation`,description:`Omit AppShell.SideNav for auth flows, onboarding, or minimal layouts. Left and right workspace insets match on desktop.`,image:A,actionBleed:`small`,action:(0,E.jsx)(l,{kind:`secondary`,variant:`rounded`,label:`Continue`})}),I]})})]}),J={render:()=>q(`inset`)},Y={name:`Mobile workspace inset - 4px (A)`,parameters:{viewport:{defaultViewport:`mobile1`}},render:()=>q(`inset`)},X={name:`Mobile workspace inset - flush (B)`,parameters:{viewport:{defaultViewport:`mobile1`}},render:()=>q(`flush`)},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <PlaygroundDemo />
}`,...z.parameters?.docs?.source},description:{story:`All slots populated, default settings. Resize the viewport to mobile to see
the drawer take over (the mobile-menu trigger appears on the right of the
header).`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <AppShell>
      <AppShell.SkipLink />
      <AppShell.Header>
        <Header title="Acme" showBackButton={false} logo={<StoryMark />} logoSize="small" logoHref="#" logoLinkLabel="Home" actions={<DemoHeaderActions />} />
      </AppShell.Header>
      <AppShell.SideNav drawerLogo={drawerLogo}>
        <NavItems selectedPath="/studios" />
      </AppShell.SideNav>
      <AppShell.Content>
        <AppShell.Main>
          <div className="pt-2xlg">{mainScrollHint}</div>
        </AppShell.Main>
      </AppShell.Content>
    </AppShell>
}`,...B.parameters?.docs?.source},description:{story:'`logoSize="small"` swaps the wordmark for the brand mark in a 40x40 slot,\ncentred above the rail\'s icon column. The default `large` logo starts in\nline with the rail icons instead.',...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <AppShell allowedPaths={["/settings"]}>
      <AppShell.SkipLink />
      <AppShell.Header>
        <Header {...headerLogoProps} title="Acme - billing required" showBackButton={false} actions={<DemoHeaderActions />} />
      </AppShell.Header>
      <AppShell.SideNav drawerLogo={drawerLogo}>
        <NavItems selectedPath="/settings" />
      </AppShell.SideNav>
      <AppShell.Content>
        <AppShell.Main>
          <PageHead variant="none" title="Only /settings is reachable" description="Navigation is gated with allowedPaths - other routes are hidden from the rail and drawer." actionBleed="small" action={<Button kind="primary" variant="rounded" label="Manage billing" />} />
          {mainScrollHint}
        </AppShell.Main>
      </AppShell.Content>
    </AppShell>
}`,...V.parameters?.docs?.source},description:{story:'`allowedPaths` filters `AppShell.NavItem` children out of both rail and\ndrawer. Use case: hide everything except `/settings` while a subscription\nis inactive - the header (including a "Manage billing" CTA) stays\nuntouched.',...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <AppShell defaultRailExpanded>
      <AppShell.SkipLink />
      <AppShell.Header>
        <Header {...headerLogoProps} title="Acme" showBackButton={false} actions={<DemoHeaderActions />} />
      </AppShell.Header>
      <AppShell.SideNav drawerLogo={drawerLogo}>
        <NavItems selectedPath="/studios" />
      </AppShell.SideNav>
      <AppShell.Content>
        <AppShell.Main>
          <PageHead variant="progressiveBlur" title="Studios - with in-page filter influencer" description="PageHead sits full-bleed above the grid row. The filter rail is a second influencer inside GridWrapper." image={demoPageHeadImage} actionBleed="small" action={<Button kind="secondary" variant="rounded" label="Add studio" />} />
          <GridWrapper className="py-2xlg" mode="fullwidth">
            <GridInfluencer>
              <aside className="bg-background-secondary p-md gap-sm flex w-[240px] flex-col rounded-md">
                <div className="gap-xs flex items-center">
                  <IconFilter size={16} />
                  <span className="text-sm font-medium">Filters</span>
                </div>
                <Button kind="secondary" size="small" label="By location" />
                <Button kind="secondary" size="small" label="By status" />
              </aside>
            </GridInfluencer>
            <Grid>
              <Column sm={4} md={8} lg={16}>
                {mainScrollHint}
              </Column>
            </Grid>
          </GridWrapper>
        </AppShell.Main>
      </AppShell.Content>
    </AppShell>
}`,...H.parameters?.docs?.source},description:{story:"Two influencer levels: `AppShell.SideNav` is the **shell influencer**\n(Carbon's term - it reserves left-side space and the main column adapts);\ninside `AppShell.Main`, a page can use `<GridWrapper>` with its own\n`<GridInfluencer>` for an in-page secondary panel (filters, table-of-\ncontents). The two layers compose without fighting each other.\n\n`Column` spans the full 4 / 8 / 16 columns at every breakpoint so the page\nbody fills the available width next to the in-page filter rail. Without\nexplicit `sm` / `md` spans, `Column` defaults to span-1 below `lg` and the\ncontent would render as a narrow strip. The hero uses {@link PageHead}\nfull-bleed above this grid.",...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <DesktopL2LayersDemo />
}`,...W.parameters?.docs?.source},description:{story:"Desktop layout from the App Shell template: stacked chrome with `l2Open`\ndriving the main surface slide.",...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <WithL2NavigationDemo />
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => withoutNavigationShell("inset")
}`,...J.parameters?.docs?.source},description:{story:"Shell without `<AppShell.SideNav>`: desktop chrome uses the same 8px inset on\nthe left as on the right (`pl-sm` / `pr-sm`). No mobile-menu trigger is shown.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "Mobile workspace inset - 4px (A)",
  parameters: {
    viewport: {
      defaultViewport: "mobile1"
    }
  },
  render: () => withoutNavigationShell("inset")
}`,...Y.parameters?.docs?.source},description:{story:"Below `md` (640px): 4px (`spacing-xs`) inset on the left, right, and bottom of\nthe stacked main chrome (Option A).",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "Mobile workspace inset - flush (B)",
  parameters: {
    viewport: {
      defaultViewport: "mobile1"
    }
  },
  render: () => withoutNavigationShell("flush")
}`,...X.parameters?.docs?.source},description:{story:"Below `md` (640px): flush (0px) inset on the left, right, and bottom; bottom corners of the\nstacked chrome are square (Option B).",...X.parameters?.docs?.description}}},Z=[`Playground`,`SmallLogo`,`GatedRoutes`,`WithGridInfluencer`,`DesktopL2Layers`,`WithL2Navigation`,`WithoutNavigation`,`MobileWorkspaceInsetA`,`MobileWorkspaceInsetB`]}))();export{W as DesktopL2Layers,V as GatedRoutes,Y as MobileWorkspaceInsetA,X as MobileWorkspaceInsetB,z as Playground,B as SmallLogo,H as WithGridInfluencer,K as WithL2Navigation,J as WithoutNavigation,Z as __namedExportsOrder,D as default};