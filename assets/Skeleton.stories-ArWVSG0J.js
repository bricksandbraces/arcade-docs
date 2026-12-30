import{n as e}from"./chunk-jRWAZmH_.js";import{Fi as t,sl as n,t as r}from"./iframe-CcZbdrl4.js";var i,a,o,s,c;e((()=>{r(),i=n(),a={title:`Components/Skeleton`,component:t,tags:[`autodocs`],argTypes:{shape:{control:`inline-radio`,options:[`rectangle`,`circle`]},animate:{control:`boolean`}}},o={args:{shape:`rectangle`,animate:!0},render:e=>(0,i.jsxs)(`div`,{className:`flex flex-col gap-16`,children:[(0,i.jsxs)(`div`,{className:`flex items-center gap-12`,children:[(0,i.jsx)(t,{...e,shape:`circle`,width:32,height:32}),(0,i.jsxs)(`div`,{className:`flex flex-1 flex-col gap-8`,children:[(0,i.jsx)(t,{...e,height:14,className:`w-[40%]`}),(0,i.jsx)(t,{...e,height:14,className:`w-[70%]`})]})]}),(0,i.jsx)(t,{...e,height:140,className:`w-full`})]})},s={render:()=>(0,i.jsx)(`div`,{className:`flex flex-col gap-12`,children:(0,i.jsx)(t,{className:`rounded-8 h-[120px] w-full`})})},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    shape: "rectangle",
    animate: true
  },
  render: (args: any) => <div className="flex flex-col gap-16">
      <div className="flex items-center gap-12">
        <SkeletonPrimitive {...args} shape="circle" width={32} height={32} />
        <div className="flex flex-1 flex-col gap-8">
          <SkeletonPrimitive {...args} height={14} className="w-[40%]" />
          <SkeletonPrimitive {...args} height={14} className="w-[70%]" />
        </div>
      </div>
      <SkeletonPrimitive {...args} height={140} className="w-full" />
    </div>
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-12">
      <SkeletonPrimitive className="rounded-8 h-[120px] w-full" />
    </div>
}`,...s.parameters?.docs?.source}}},c=[`Playground`,`Skeleton`]}))();export{o as Playground,s as Skeleton,c as __namedExportsOrder,a as default};