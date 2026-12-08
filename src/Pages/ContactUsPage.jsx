import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import Contactus from '../Components/Contactus'

function ContactUsPage() {
    return (
        <>
            <Breadcrum title={"Contact Us"} description={"This is Contact Us Page"} />
            <Contactus/>
        </>


    )
}

export default ContactUsPage