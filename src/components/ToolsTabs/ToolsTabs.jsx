// import React, { useState } from "react";
// import "./ToolsTabs.css";

// const tools = [

// {
// name:"Background Remover",
// category:"image",
// icon:"🛠️"
// },

// {
// name:"PDF Editor",
// category:"pdf",
// icon:"📄"
// },

// {
// name:"Word to PDF",
// category:"converter",
// icon:"📑"
// },

// {
// name:"PDF to Word",
// category:"converter",
// icon:"📘"
// },

// {
// name:"JPG to PNG",
// category:"image",
// icon:"🖼️"
// }

// ]

// export default function ToolsTabs(){

// const [active,setActive] = useState("all")

// const filtered =
// active==="all"
// ? tools
// : tools.filter(tool => tool.category === active)

// return(

// <section className="tools-section">

// <h2>All Free Online Tools</h2>

// <div className="tabs">

// <button
// className={active==="all" ? "active":""}
// onClick={()=>setActive("all")}
// >
// All Tools
// </button>

// <button
// className={active==="image" ? "active":""}
// onClick={()=>setActive("image")}
// >
// Image Tools
// </button>

// <button
// className={active==="pdf" ? "active":""}
// onClick={()=>setActive("pdf")}
// >
// PDF Tools
// </button>

// <button
// className={active==="converter" ? "active":""}
// onClick={()=>setActive("converter")}
// >
// Converters
// </button>

// </div>

// <div className="tools-grid">

// {filtered.map((tool,index)=>(

// <div className="tool-card" key={index}>

// <div className="tool-icon">
// {tool.icon}
// </div>

// <h3>{tool.name}</h3>

// <p>
// Lorem ipsum dolor sit amet consectetur adipiscing elit.
// </p>

// </div>

// ))}

// </div>

// </section>

// )

// }

import React, { useState } from "react";
import "./ToolsTabs.css";

const tabs = [
{ id:"all", label:"All Tools" },
{ id:"image", label:"Image Tools" },
{ id:"pdf", label:"PDF Tools" },
{ id:"edit", label:"Edit Files" }
]

const tools = [

{ name:"Background Remover", category:"image", icon:"🖼️" },

{ name:"PDF Editor", category:"edit", icon:"📄" },

{ name:"WORD Editor", category:"edit", icon:"📄" },

{ name:"Word to PDF", category:"pdf", icon:"📑" },

{ name:"PDF to Word", category:"pdf", icon:"📘" },

{ name:"JPG to PNG", category:"image", icon:"🖼️" } ,

{ name:"PNG to JPG", category:"image", icon:"🖼️" } ,

{ name:"AVIF to JPG", category:"image", icon:"🖼️" } ,

{ name:"AVIF to PNG", category:"image", icon:"🖼️" } ,

{ name:"JPG to WEBP", category:"image", icon:"🖼️" } ,

{ name:"WEBP to JPG", category:"image", icon:"🖼️" } ,

{ name:"WEBP to PNG", category:"image", icon:"🖼️" } ,

{ name:"JPG to PDF", category:"pdf", icon:"🖼️" }

]

export default function ToolsTabs(){

const [active,setActive] = useState("all")

const filtered =
active === "all"
? tools
: tools.filter(t => t.category === active)

return(

<section className="tools-section">

<h2>All Free Online Tools</h2>

{/* Tabs */}

<div className="tabs-wrapper">

<div className="tabs">

{tabs.map(tab => (

<button
key={tab.id}
className={active === tab.id ? "tab active" : "tab"}
onClick={()=>setActive(tab.id)}
>

{tab.label}

</button>

))}

</div>

</div>

{/* Tools */}

<div className="tools-grid">

{filtered.map((tool,index)=>(

<div className="tool-card" key={index}>

<div className="tool-icon">{tool.icon}</div>

<h3>{tool.name}</h3>

<p>
Lorem ipsum dolor sit amet consectetur adipiscing elit
</p>

</div>

))}

</div>

</section>

)

}