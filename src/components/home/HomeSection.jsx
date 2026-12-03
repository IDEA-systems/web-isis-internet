import PrincipalSecction from "@/components/home/PrincipalSection";
import SocialNetworks from "@/components/home/SocialNetworks";
import PackageSection from "@/components/home/PackageSection";
import InternetService from "@/components/home/InternetService";
import TelevisionService from "@/components/home/TelevisionService";
import QualityService from "@/components/home/QualityService";
import ContactSection from "@/components/home/ContactSection";
import InformationSection from "@/components/home/InformationSection";
import ServiceSection from "@/components/home/ServiceSection";


export default function HomeSection() {
  return (
    <div className="w-full">
      <PrincipalSecction />
      <SocialNetworks />
      <ServiceSection />
      <InternetService />
      <PackageSection />
      <TelevisionService />
      <QualityService />
      <InformationSection />
      <ContactSection />
    </div>
  )
}