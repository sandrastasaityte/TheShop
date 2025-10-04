import React from 'react'
import './Coupon.css'

const Coupon = () => {
  return (
    <div className="cart-footer-coupon">
        <div className="cart-discount">
            <form action="">
                <input type="text" className="cart-discount-input" value="Coupon" />
                <input type="text" className="cart-discount-submit" value="Apply" />
            </form>
        </div>
      
    </div>
  )
}

export default Coupon
