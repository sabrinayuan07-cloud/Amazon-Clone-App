import React from 'react'
import './Header.css'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket'
import ArrowDropDown from '@mui/icons-material/ArrowDropDown'

function Header() {
  return (
    <div className="header">
        <img className='header__logo'
        src='http://pngimg.com/uploads/amazon/amazon_PNG11.png'
        alt="Amazon Logo"/>

        <div className="header__search">
            <input className='header__searchInput' type="text" />
            <SearchIcon className='header__searchIcon' />
        </div>

        <div className="header_country">
            <span className="header_flag">🇨🇦</span>
            <span className="header_lang">EN</span>
            <ArrowDropDown className="header_arrow" />
        </div>

        <div className="header__nav">
            <div className='header__option'>
                <span className='header__optionLineOne'>Hello, sign in</span>
                <span className='header__optionLineTwo'>Accounts & Lists</span>
            </div>

            <div className='header__option'>
                <span className='header__optionLineOne'>Returns</span>
                <span className='header__optionLineTwo'>& Orders</span>
            </div>

            <div className='header__option'>
                <span className='header__optionLineOne'>Your</span>
                <span className='header__optionLineTwo'>Prime</span>
            </div>

            <div className="header__optionBasket">
                <ShoppingBasketIcon />
                <span className='header__optionLineTwo header__basketCount'>0</span>
            </div>
        </div>
        
    </div>
  )
}

export default Header
