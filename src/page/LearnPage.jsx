import Header from '../components/learnPage/header'
import Hero from '../components/learnPage/hero'
import Features from '../components/learnPage/features'
import BuiltFor from '../components/learnPage/built-for'
import CaseStudy from '../components/learnPage/case-study'
import Infrastructure from '../components/learnPage/infrastructure'
import Footer from '../components/learnPage/footer'
import FormJoin from '../components/form/FormJoin'
import { useState } from 'react'

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  // function handleClick() to display form join when the button is clicked
  const handleClick = () => {
    setShowForm(true);
  };
  return (
    <div>
        <main className="w-full min-h-screen bg-slate-950">
          <Header onShowForm={handleClick}/>
          <Hero />
          <Features />
          <BuiltFor />
          <CaseStudy />
          <Infrastructure />
          <Footer />
        </main>
        {showForm && 
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50'>
          <FormJoin onClose={() => setShowForm(false)} />
        </div>}
    </div>
    
  )
}
