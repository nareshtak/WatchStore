import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import Faq from '../Components/Faq'

function FaqPage() {
  return (
    <>
    <Breadcrum title={"FAQ"} description={"This is FAQ Page"}/>
    <Faq/>
    </>
  )
}

export default FaqPage