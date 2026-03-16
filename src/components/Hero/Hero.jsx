import React from "react";
import "./Hero.css";
import CosmicSearch from "../CosmicSearch/CosmicSearch";

const Hero = () => {

return (

<section className="hero">

<div className="hero-left">

<h1>
All-in-One <br/>
Free Online <span>Tools</span>
</h1>

<p>
Free file converters, background remover, PDF editor & more –
fast & easy to use!
</p>


<CosmicSearch/>

</div>

<div className="hero-right">

<img src="/images/hero.png" alt="hero-image"/>

</div>

</section>

)

}

export default Hero