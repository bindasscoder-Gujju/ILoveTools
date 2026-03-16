// import React, { useState } from "react";
// import "./Navbar.css";

// export default function Navbar() {

// const [open,setOpen] = useState(false)

// return (

// <header className="navbar">

// <div className="nav-inner">

// <div className="logo">
// <span className="heart">❤️</span>
// <span>I Love</span>
// <b>Tools</b>
// </div>

// <ul className="nav-links">
// <li>Home</li>
// <li>Tools</li>
// <li>Features</li>
// <li>Pricing</li>
// <li>Extras</li>
// </ul>

// <div className="nav-buttons">
// <button className="login">Login</button>
// <button className="signup">Sign Up</button>
// </div>

// <div className="hamburger" onClick={()=>setOpen(true)}>
// ☰
// </div>

// </div>


// {/* OFFCANVAS */}

// <div className={`mobile-menu ${open ? "show" : ""}`}>

// <div className="menu-header">

// <div className="logo">
// ❤️ I Love <b>Tools</b>
// </div>

// <div className="close" onClick={()=>setOpen(false)}>
// ✕
// </div>

// </div>

// <ul className="menu-links">

// <li>Home</li>
// <li>Tools</li>
// <li>Features</li>
// <li>Pricing</li>
// <li>Extras</li>

// </ul>

// <div className="menu-buttons">
// <button className="login">Login</button>
// <button className="signup">Sign Up</button>
// </div>

// </div>

// </header>

// )

// }

// option 2 

// import React, { useState } from "react";
// import "./Navbar.css";

// export default function Navbar() {

// const [open,setOpen] = useState(false)
// const [mega,setMega] = useState(false)

// return (

// <header className="navbar">

// <div className="nav-inner">

// <div className="logo">
// <span className="heart">❤️</span>
// <span>I Love</span>
// <b>Tools</b>
// </div>

// <ul className="nav-links">

// <li>Home</li>
// <li>Tools</li>
// <li>Features</li>
// <li>Pricing</li>

// <li
// className="mega-parent"
// onMouseEnter={()=>setMega(true)}
// onMouseLeave={()=>setMega(false)}
// >
// All PDF Tools ▾
// </li>

// </ul>

// <div className="nav-buttons">
// <button className="login">Login</button>
// <button className="signup">Sign Up</button>
// </div>

// <div className="hamburger" onClick={()=>setOpen(true)}>
// ☰
// </div>

// </div>


// {/* MEGA MENU */}

// <div
// className={`mega-menu ${mega ? "show" : ""}`}
// onMouseEnter={()=>setMega(true)}
// onMouseLeave={()=>setMega(false)}
// >

// <div className="mega-container">

// <div className="mega-grid">

// <div className="mega-col">
// <h4>ORGANIZE PDF</h4>
// <p>Merge PDF</p>
// <p>Split PDF</p>
// <p>Remove Pages</p>
// <p>Extract Pages</p>
// <p>Organize PDF</p>
// <p>Scan to PDF</p>
// </div>

// <div className="mega-col">
// <h4>OPTIMIZE PDF</h4>
// <p>Compress PDF</p>
// <p>Repair PDF</p>
// <p>OCR PDF</p>
// </div>

// <div className="mega-col">
// <h4>CONVERT TO PDF</h4>
// <p>JPG to PDF</p>
// <p>WORD to PDF</p>
// <p>POWERPOINT to PDF</p>
// <p>EXCEL to PDF</p>
// <p>HTML to PDF</p>
// </div>

// <div className="mega-col">
// <h4>CONVERT FROM PDF</h4>
// <p>PDF to JPG</p>
// <p>PDF to WORD</p>
// <p>PDF to POWERPOINT</p>
// <p>PDF to EXCEL</p>
// <p>PDF to PDF/A</p>
// </div>

// <div className="mega-col">
// <h4>EDIT PDF</h4>
// <p>Rotate PDF</p>
// <p>Add page numbers</p>
// <p>Add watermark</p>
// <p>Crop PDF</p>
// <p>Edit PDF</p>
// </div>

// <div className="mega-col">
// <h4>PDF SECURITY</h4>
// <p>Unlock PDF</p>
// <p>Protect PDF</p>
// <p>Sign PDF</p>
// <p>Redact PDF</p>
// <p>Compare PDF</p>
// </div>

// </div>

// </div>

// </div>


// {/* MOBILE MENU */}

// <div className={`mobile-menu ${open ? "show" : ""}`}>

// <div className="menu-header">

// <div className="logo">
// ❤️ I Love <b>Tools</b>
// </div>

// <div className="close" onClick={()=>setOpen(false)}>
// ✕
// </div>

// </div>

// <ul className="menu-links">

// <li>Home</li>
// <li>Tools</li>
// <li>Features</li>
// <li>Pricing</li>

// <li className="mobile-mega">

// All PDF Tools

// <div className="mobile-mega-content">

// <p>Merge PDF</p>
// <p>Split PDF</p>
// <p>Compress PDF</p>
// <p>JPG to PDF</p>
// <p>PDF to JPG</p>
// <p>Edit PDF</p>

// </div>

// </li>

// </ul>

// <div className="menu-buttons">
// <button className="login">Login</button>
// <button className="signup">Sign Up</button>
// </div>

// </div>

// </header>

// )

// }

// option 3 

import React, { useState } from "react";
import "./Navbar.css";

// import merge from "../assets/merge.png";
// import split from "../assets/split.png";
// import compress from "../assets/compress.png";
// import jpgpdf from "../assets/jpgpdf.png";
// import pdfjpg from "../assets/pdfjpg.png";
// import edit from "../assets/edit.png";

export default function Navbar() {

const [open,setOpen] = useState(false)
const [mega,setMega] = useState(false)
const [mobileMega,setMobileMega] = useState(false)

return (

<header className="navbar">

<div className="nav-inner">

<div className="logo">
❤️ I Love <b>Tools</b>
</div>

<ul className="nav-links">

<li>Home</li>
<li>Tools</li>
<li>Features</li>
<li>Pricing</li>

<li
className="mega-parent"
onMouseEnter={()=>setMega(true)}
onMouseLeave={()=>setMega(false)}
>
All PDF Tools ▾
</li>

</ul>

<div className="nav-buttons">
<button className="login">Login</button>
<button className="signup">Sign Up</button>
</div>

<div className="hamburger" onClick={()=>setOpen(true)}>
☰
</div>

</div>


{/* DESKTOP MEGA MENU */}

<div
className={`mega-menu ${mega ? "show" : ""}`}
onMouseEnter={()=>setMega(true)}
onMouseLeave={()=>setMega(false)}
>

<div className="mega-container">

<div className="mega-grid">

<div className="mega-col">

<h4>ORGANIZE PDF</h4>

<div className="mega-item">
{/* <img src={merge} alt=""/> */}
<span>Merge PDF</span>
</div>

<div className="mega-item">
{/* <img src={split} alt=""/> */}
<span>Split PDF</span>
</div>

</div>

<div className="mega-col">

<h4>OPTIMIZE PDF</h4>

<div className="mega-item">
{/* <img src={compress} alt=""/> */}
<span>Compress PDF</span>
</div>

</div>

<div className="mega-col">

<h4>CONVERT</h4>

<div className="mega-item">
{/* <img src={jpgpdf} alt=""/> */}
<span>JPG to PDF</span>
</div>

<div className="mega-item">
{/* <img src={pdfjpg} alt=""/> */}
<span>PDF to JPG</span>
</div>

</div>

<div className="mega-col">

<h4>EDIT PDF</h4>

<div className="mega-item">
{/* <img src={edit} alt=""/> */}
<span>Edit PDF</span>
</div>

</div>

</div>

</div>

</div>


{/* MOBILE MENU */}

<div className={`mobile-menu ${open ? "show" : ""}`}>

<div className="menu-header">

<div className="logo">
❤️ I Love <b>Tools</b>
</div>

<div className="close" onClick={()=>setOpen(false)}>
✕
</div>

</div>

<ul className="menu-links">

<li>Home</li>
<li>Tools</li>
<li>Features</li>
<li>Pricing</li>

<li className="mobile-mega">

<div
className="mobile-mega-title"
onClick={()=>setMobileMega(!mobileMega)}
>

All PDF Tools
<span>{mobileMega ? "−" : "+"}</span>

</div>

{mobileMega && (

<div className="mobile-mega-content">

<div className="mobile-item">
{/* <img src={merge} alt=""/> */}
<span>Merge PDF</span>
</div>

<div className="mobile-item">
{/* <img src={split} alt=""/> */}
<span>Split PDF</span>
</div>

<div className="mobile-item">
{/* <img src={compress} alt=""/> */}
<span>Compress PDF</span>
</div>

<div className="mobile-item">
{/* <img src={jpgpdf} alt=""/> */}
<span>JPG to PDF</span>
</div>

<div className="mobile-item">
{/* <img src={pdfjpg} alt=""/> */}
<span>PDF to JPG</span>
</div>

</div>

)}

</li>

</ul>

<div className="menu-buttons">
<button className="login">Login</button>
<button className="signup">Sign Up</button>
</div>

</div>

</header>

)

}