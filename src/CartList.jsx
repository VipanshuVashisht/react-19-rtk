import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearAllItems, removeItem } from "./redux/features/cartSlice";
import { useNavigate } from "react-router-dom";

const CartList = () => {
    const cartSelector = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const [cartItems, setCartItems] = useState(cartSelector);
    const navigate = useNavigate();

    useEffect(() => {
        setCartItems(cartSelector)
    }, [cartSelector])

    const manageQuantity = (id, q) => {
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
        const cartTempItems = cartSelector.map((item) => {
            return item.id == id ? { ...item, quantity } : item
        })

        setCartItems(cartTempItems);
    }

    const handlePlaceOder = () => {
        localStorage.clear();
        dispatch(clearAllItems());
        alert("order placed");
        navigate('/');
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h2>Your Cart Items</h2>
                <span>{cartItems.length} items</span>
            </div>
            {
                cartItems.length > 0 ? cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                        <div className="item-info">
                            <img src={item.thumbnail} />
                            <div className="item-details">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                        </div>
                        <div className="item-actions">
                            <div style={{ display: 'flex' }}>
                                <input
                                    onChange={(e) => manageQuantity(item.id, e.target.value)}
                                    style={{ margin: '15px' }}
                                    type="number"
                                    placeholder="enter quantity"
                                    value={item.quantity ? item.quantity : 1}
                                />
                                <div>
                                    <span className="price">${(item.quantity ? item.quantity * item.price : item.price).toFixed(2)}</span>
                                    <button 
                                        onClick={() => dispatch(removeItem(item))}
                                        className="btn"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : null
            }
            <div className="cart-footer">
                Total : 
                ${(cartItems.reduce((sum, item) => {
                        return item.quantity ? (
                            sum + item.quantity * item.price
                        ) : (
                            sum + item.price
                        )
                    }, 0)
                ).toFixed(2)}
            </div>
            <button onClick={handlePlaceOder} className="btn">Place Order</button>
        </div>
    )
}

export default CartList