import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import About from '../Components/About'

function AboutPage() {
  return (
    <>
     <Breadcrum title="About" description="This is Description" />
     <About/>
    </>
  )
}

export default AboutPage