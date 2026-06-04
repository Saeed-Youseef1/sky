import Image from "next/image";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Footer from "./components/Footer";
import PartnersSection from "./components/PartnersSection";
import WhatsAppWidget from "./components/WhatsAppWidget";
import OurServices from "./components/OurServices";
import OurStores from "./components/OurStores";
import AboutPremium from "./components/AboutPremium";
import ProductsSlider from "./components/ProductsSlider";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";


export default function Home() {
  return (
    <>
      <Navbar></Navbar>
      <Main></Main>
      <WhatsAppWidget></WhatsAppWidget>
      <AboutPremium></AboutPremium>
      <OurServices></OurServices>
      <ProductsSlider></ProductsSlider>
      <OurStores></OurStores> <Stats />
      <Testimonials></Testimonials>
      <PartnersSection></PartnersSection>
      <Footer></Footer>
    </>
  );
}
