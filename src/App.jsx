import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HomeSection from '@/components/home/HomeSection'

export default function App() {
  return (
    <div className="lg:w-[80vw] w-full mx-auto border-x-4 border-black">
      <Header />
      <HomeSection />
      <Footer />
    </div>
  )
}
