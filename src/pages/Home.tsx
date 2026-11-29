import CTASection from '../components/CTASection'
import WhyUsSection from '../components/WhyUsSection'
import AreaSection from '../components/AreaSection'
import PropertyCarousel from '../components/PropertyCarousel'
import FeaturedLand from '../components/FeaturedLand'
import StatsSection from '../components/StatsSection'
import HomeInvestmentSection from '../components/HomeInvestmentSection'
import HeroSection from '../components/HeroSection'
import FormComponent from '../components/FormComponent'
import '../styles/homeResponsive.css'

const Home = () => {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <HomeInvestmentSection />
      <PropertyCarousel />
      <FeaturedLand />
      <WhyUsSection />
      <CTASection />
      <AreaSection />
      <FormComponent />
    </>
  )
}

export default Home