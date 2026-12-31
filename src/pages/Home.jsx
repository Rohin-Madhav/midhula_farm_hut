import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import Gallery from '../components/Gallery';
import About from '../components/About';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <div>
          <Hero/>
          <Categories/>
          {/* <FeaturedProducts/> */}
          <Gallery/>
          <About/>
          <Contact/>
        </div>
    );
}

export default Home;
