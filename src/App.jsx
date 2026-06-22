import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Banner from './Banner/Banner';
import Pricing from './Banner/Pricing';
import Learn from './Banner/Learn';
import SignIn from './Banner/SignIn';
import LogIn from './Banner/LogIn';
import Chat from './Banner/Chat';
import Hero from './Hero.jsx';
import Card from './Card.jsx';

function App() {
  

  return (
    <>
      <Banner/>
      <Routes>
       <Route path="/app" element={<Hero/>}/>
       <Route path="/pricing" element={<Pricing/>}/>
       <Route path="/learn" element={<Learn/>}/>
       <Route path="/signin" element={<SignIn/>}/>
       <Route path="login" element={<LogIn/>}/>
       <Route path="chat" element={<Chat/>}/>
      </Routes>
      <div className="bg-green-400 w-full h-170">
        <div className="w-full text-center xl:w-2full">
        <h1 className="text-6xl font-bold  p-8">Features</h1>
        <p className='p-4 text-center mb-12 text-2xl font-light'>Check out the amazing features within our AI Finance Advisor!</p>
         </div>
        <div className="grid grid-cols-3 gap-6 justify-items-center">
          <Card 
          image="/images/Plan.png"
          feature="Personalised Plans" 
          pointOne="Clarity and Organization" 
          pointTwo="Self-Care and Reflection"/>
          <Card 
          image="/images/Insights.png"
          feature="Real-Time Insights" 
          pointOne="Breakdown Spending and Merchant Tracking" 
          pointTwo="Trends and Patterns"/>
          <Card 
          image="/images/AI.png"
          feature="24/7 AI Guidance" 
          pointOne="Personalised Support and Accessibility" 
          pointTwo="Content Generation and Information Summarization"/>
        </div>

      </div>
      

      
      

    </>
  )
}

export default App;
