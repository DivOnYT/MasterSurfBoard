// @ts-ignore
import React , { Component } from 'react';
import './About.css';

import '../../Resources/types'

/*  IMPORT DE COMPONENTS REACT */
import PaypalButton from '../../Components/shared/PaypalButton/PaypalButton'
import CoffeeButton from '../../Components/shared/CoffeeButton/CoffeeButton'
import DiscordButton from '../../Components/shared/DiscordButton/DiscordButton'
import TiktokButton from '../../Components/shared/TiktokButton/TiktokButton'

/* IMPORT DE RESOURCES*/
import ContactImage from '../../Resources/Images/ContactImage.webp'
import Mail from '../../Resources/Icons/mail.png'
import celebi from '../../Resources/Icons/celebi.webp'
import donate from '../../Resources/Images/donationAfter.webp'
import donation from '../../Resources/Icons/donate.png'

class About extends Component{
    render() {
      document.title = "MasterSurfBoard - About"
        return (
            <div className={'AboutPage'} id={'test'}>
              <div className={'aboutMe'}>
                  <img className={'ImgAboutMe'} src={celebi} alt={''}/>
                  <div className={'TextAbout'}>
                    <h1>About Us</h1>
                    <h5>French Developer <span>& surfer</span></h5>
                    <p className={'TextAboutMe'}>
                      My name is
                      <span className={'blueSky'}> Côme d'Hérouville </span>
                      . I was
                      <span className={'blueSky'}> 17 </span>
                      years old when I started this Project. I was living in French Polynesia
                      with the mythic spot of
                      <span className={'blueSky'}> Teahupoo</span>
                      . I've started learning surfing by the way when I arrived.
                      I quickly falled in love with surfing and I've searched how to get
                      my own board. At this moment I realized that there is a lot of bullshit
                      about
                      <span className={'yellow'}> HOW </span>
                      to choose your board. And I searched how to help you guys choosing your
                      board on
                      <span className={'yellow'}> easiest </span>
                      way than before.
                    </p>
                  </div>
                </div>
              <div className={'aboutMe'}>
                <div className={'TextAbout'}>
                  <h1>Support Us</h1>
                    <h5>Support Us with Donations <img src={donation} alt={'Donation Icon'} width={25} height={25}/></h5>
                    <p className={'TextAboutDonations'}>
                      Donation ? What is this? Donation is gaving some Money to
                      <span className={'blue'}> pay the servers </span>
                      ,
                      <span className={'blue'}> the developer </span>
                      ( me xD for some news functionnalities ).
                      Support all the
                      <span className={'blueSky'}> kooks </span>
                      or
                      <span className={'blueSky'}> pro's </span> to choose future surfboards. They'll
                      <span className={'heartRed'}> Thank you</span>
                      .
                    </p>
                  <h5>How to donate to MasterSurfBoardz ?</h5>
                  <p>
                    It's simple all you need to do is send a bank transfer of the
                    amount you want to the MasterSurfboardz paypal.
                    <br/>You can also Buy a coffee to support my work.
                    <br/>We will receiv it quickly and<span className={'heartRed'}> thanking </span>you so much.
                    <br/><span className={'yellow'}>YOU </span>
                    make this website live. You can view the links below.
                  </p>
                  <div className={'DonateButtons'}>
                    <PaypalButton/>
                    <CoffeeButton/>
                  </div>
                </div>
                <img className={'DonationImg'} src={donate} alt={''}/>

              </div>
              <div className={'aboutMe'}>
                  <img className={'DonationImg'} src={ContactImage} alt={''} />
                  <div className={'TextAbout'}>
                    <h1>Contact Us</h1>
                    <h5>Contact Us <span>with e-mail</span><img className={'MailImg'} src={Mail} alt={'Mail Icon'} height={25} width={25}/></h5>
                    <p className={'TextAboutMe'}>
                      You can send us an email to let us know about any
                      <span className={'heartRed'}> bugs</span>
                      ,
                      <span className={'heartRed'}> interesting </span>
                      features to add,
                      <span className={'heartRed'}> partnerships</span>
                      .
                      <br/>
                      We make sure to read
                      <span className={'yellow'}> all </span>
                      your emails :)
                      <br/><br/>
                      Here it is :
                      <span className={'blue'}> MasterSurfBoard@gmail.com</span>
                    </p>
                    <h5>Contact us by Social Medias</h5>
                    <p>
                        You can join the discord server to talk about your experiences, fears, and anything related to surfing.
                        You can ask for advice on a surf clip from your last session.
                        <br/><br/>
                        You can also follow our tiktok account to follow upcoming events and updates.
                        <br/>You can just follow us for our pretty cool surf edits.
                    </p>
                    <div >
                      <DiscordButton/>
                      <TiktokButton/>
                    </div>
                  </div>

                </div>

            </div>
        );
    }
}

export default About;
