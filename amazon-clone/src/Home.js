import React from 'react'
import './Home.css'
import Product from './Product'

function Home() {
  return (
    <div className="Home">
      <div className="home__container">
        <img className="home_image"
        src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg" 
        alt="" />
      </div>

      <div className="home__row">
        <Product id="12341234" 
        title="SharkNinja NC299AMZ CREAMi Ice Cream Maker, for Gelato, Mix-ins, Milkshakes, Sorbet, Smoothie Bowls & More" 
        price = {159.99} 
        image = "https://m.media-amazon.com/images/I/71sfGeMtEgL._AC_SL1500_.jpg" 
        rating={5}/>

        <Product id = "83739283" 
        title= "Maybelline New York Lash Sensational Sky High Washable Eyelash Mascara Makeup" 
        price = {18.99} 
        image = "https://m.media-amazon.com/images/I/71MQo8pHmBL._AC_SL1500_.jpg" 
        rating={3}/>

        <Product id="77777777" 
        title="Sony WH-1000XM5 Wireless Industry Leading Noise Cancelling Headphones with Auto Noise Cancelling Optimizer"
        price = {378.00}
        image = "https://m.media-amazon.com/images/I/51aXvjzcukL._AC_SL1500_.jpg"
        rating={4}/>
      </div>

      <div className="home__row">
      <Product id="88888888" 
        title="Owala FreeSip Insulated Stainless Steel Water Bottle with Straw for Sports and Travel, BPA-Free, 24oz, Dreamy Field"
        price = {32.60}
        image = "https://m.media-amazon.com/images/I/31xGqwKcFfL._AC_SX679_.jpg"
        rating={4}/>

        <Product id="11111111" 
        title="ATTITUDE Liquid Hand Soap, Made in Canada, EWG Verified, Plant and Mineral-Based, Vegan Personal Care Products, Orange Blossom & Eucalyptus Scent, 473 mL"
        price = {8.99}
        image = "https://m.media-amazon.com/images/I/61bmkf7mctL._AC_SX679_.jpg"
        rating={5}/>

        <Product id="22222222" 
        title="Wavytalk Ionic Hair Dryer with Diffuser and Concentrator, Lightweight Quiet Blow Dryer, Powerful 1875 Watt Motor for Smooth and Fast Drying Hair, Rose Pink"
        price = {38.98}
        image = "https://m.media-amazon.com/images/I/71YsN6TElyL._AC_SX679_.jpg"
        rating={3}/>

        <Product id="33333333" 
        title="Dyson Airwrap i.d.™ Multi-Styler and Dryer"
        price = {599.98}
        image = "https://m.media-amazon.com/images/I/61k259EyWRL._SX522_.jpg"
        rating={4}/>

      </div>

      <div className="home__row">
      <Product id="44444444" 
        title="LEVOIT Air Purifiers for Bedroom Home Dorm, 3-in-1 Filter Cleaner with Fragrance Sponge for Better Sleep, Filters Smoke, Allergies, Pet Dander, Odor, Dust, Office, Desktop, Core Mini-P, White"
        price = {42.98}
        image = "https://m.media-amazon.com/images/I/71wGv7Fh2AL._AC_SL1500_.jpg"
        rating={3}/>

        <Product id="55555555" 
        title="Electric Salt and Pepper Grinder Set Automatic Battery Pepper Mill Shakers Adjustable Coarseness Upgraded Larger Capacity with Led Home and Kitchen Appliances"
        price = {11.98}
        image = "https://m.media-amazon.com/images/I/71NpF4JP7HL._AC_SL1500_.jpg"
        rating={4}/>

        <Product id="66666666" 
        title="Kusini Electric Fondue Pot Set - Chocolate Fondue Kit - Temperature Control, Detachable Serving Trays, & 4 Roasting Forks - Gift Set & Date Night Idea. Serve at Movie Night or Game Night"
        price = {22.53}
        image = "https://m.media-amazon.com/images/I/81lszWlkGGL._AC_SX679_.jpg"
        rating={4}/>

      </div>


    </div>
  )
}

export default Home
