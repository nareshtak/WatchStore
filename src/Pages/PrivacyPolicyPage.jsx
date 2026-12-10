import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import PrivacyPolicy from '../Components/PrivacyPolicy'

function PrivacyPolicyPage() {
  return (
    <>
    <Breadcrum title={"Privacy Policy"} 
    description={"Here We have mentioned all the Privacy Policies that will help you to find, we will protect your data."} />

    <PrivacyPolicy/>
    </>
  )
}

export default PrivacyPolicyPage