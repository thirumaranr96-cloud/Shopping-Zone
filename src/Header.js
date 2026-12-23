import React from 'react';
import './Header.css';
import { FiSearch, FiShoppingBag, FiUser, FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';



const Header = () => {
  return (
    <>
    <Link to="/dashboard">User</Link>

    <Link to="/cart">Cart 🛒</Link>
      <div className='scroll-container'>
        <p className='scroll-text'>
          Free shipping. Easy Exchange Available. $ 200/- Advance Required For Confirmation
        </p>
      </div>

      <div className='header-container'>
        <div className='logo'>
          <Link to='/'>
            <img
              height='76px'
              src='https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg'
              alt='Shopping Zone - Feel at home in your Zone'
            />
          </Link>
        </div>

        <div>
          <div className='menu'>
            <Link to='/'>home</Link>
            <Link to='/shop'>shop</Link>
            <Link to='/category'>category</Link>
            <Link to='/add-product'>AddProduct</Link>
          </div>
        </div>

        <div className='icons'>
          <FiSearch />
          <span>search</span>
          <FiUser />
          <Link to="/dashboard" className="user-icon" title="My Profile">
  <FiUser />
</Link>
          <FiHeart />
          <span>heart</span>
          <FiShoppingBag />
          <span>bag</span>
          <Link to='/add-product'>+</Link>
        </div>
      </div>
    </>
  );
};

export default Header;
