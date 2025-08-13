import React from "react";
import { Container } from "semantic-ui-react";
import NewsletterSignup from "./components/NewsletterSignup";
import FeaturedArticles from "./components/FeaturedArticles";
import Footer from "./components/Footer";
import HeaderBar from "./components/HeaderBar";
import HeroSection from "./components/HeroSection";
import Tutorials from "./components/FeaturedTutorials";


export default function App() {
  return (
    <>
      <HeaderBar />
      <HeroSection />
      <Container style={{ marginTop: 20, marginBottom: 40 }}>
        <FeaturedArticles />
        <Tutorials />
        <NewsletterSignup />
      </Container>
      <Footer />
    </>
  );
}
