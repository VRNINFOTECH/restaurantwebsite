import React from 'react';
import HeroSection from '../Pages/Home/Herosection';
import { div } from 'framer-motion/client';
import Section2 from '../Pages/Home/2section'
import Service from '../Pages/Home/Service'
import Special from '../Pages/Home/Speciality'
import Chef from '../Pages/Home/Chef'
import Booking from '../Pages/Home/Booking'
import Testimony from '../Pages/Home/Testimonial';
import Blog from '../Pages/Home/Blog'

export default function Home() {
return (
    <div>
<HeroSection />
<Section2/>
<Service/>
<Special/>
<Chef/>
<Booking/>
<Testimony/>
<Blog/>

</div>
    );
}