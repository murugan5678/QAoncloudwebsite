import ClientSlider from '@/components/HomePage/Slider/Slider'
import classes from "./page.module.css"
import IndustriesPage from '@/components/IndustriesPage/IndustriesPage'
import FintechQA from '@/components/IndustriesPage/FintechQA' 
import BFSI from '@/components/IndustriesPage/BFSI'
import ServicesWeOffer from '@/components/IndustriesPage/ServicesWeOffer'
import RealPartnerships from '@/components/IndustriesPage/RealPartnerships'
import KeyBenefits from '@/components/IndustriesPage/KeyBenefits'
import FAQSection from '@/components/IndustriesPage/FAQSection'
import BetOnUs from '@/components/IndustriesPage/BetOnUs'
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWraper'
import { Banner } from '@/components/Common/Banner/Banner'

export default function page() {
  return (
    <div>
      <div className={classes.container}>
        <div className={classes.pageContent}>
          <div className={classes.homeHeroBg}> 
            <IndustriesPage />
          </div>
      
        <ClientSlider />
        <ContentWrapper> 
        <FintechQA />
        <BFSI />
        <ServicesWeOffer />
        <RealPartnerships />
        <KeyBenefits />
        <FAQSection />
        
        
        <Banner
                          title="You can bet on us to deliver quality "
                          highlight="deliver quality"
                          description="Your fintech product shouldn’t look like a bad bet. Our BFSI testing services will make sure it doesn’t. We’ll test, push, and prod every bit to ensure it works perfectly, to inspire customer trust and loyalty."
                          
                          ctaLabel="Talk to an expert"
                          ctaHref="/how-we-work"
                        />
                        </ContentWrapper>
   </div>
        
      </div>
        </div>
    
  )
}
