import React from "react";
import Testimonials from "./Testimonials";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "../components/Footer";
import Statistics from "./Statistics";
import WhyCardGen from "./WhyCardGen";
import Features from "./Features";
import UseCases from "./UseCases";
import AIGeneratorDemo from "./AIGeneratorDemo";
import Integrations from "./Integrations";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import FinalCTA from "./FinalCTA";
import Hero from "./Hero";
import About from "./About";
import Cards from "./Cards";

function Home() {
  return (
    <>
    <Hero/>
    <Statistics/>
    <About/>
    <WhyCardGen/> 
    <Features/>
    <AIGeneratorDemo/>
    <Services/>
    <Cards/>
    <UseCases/>
    <Integrations/>
    <Pricing/>
    <Testimonials/>
    <FAQ/>
    <Contact/>
    <FinalCTA/>
    <Footer/>
    </>
  );
}

export default Home;