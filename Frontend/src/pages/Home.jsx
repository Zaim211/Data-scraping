import React from 'react'
import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import PricingPlan from '../components/PricingPlan'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Hero />
        <PricingPlan />
        <Footer />
    </div>
  )
}

export default Home