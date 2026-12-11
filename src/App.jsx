import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from './components/Hero'
import Category from './components/Category'
import Order from './components/Order'
import Products from './components/Products'
import Collection from './components/Collection'
import Deals from './components/Deals'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import { X, ShoppingBag, Trash2, Heart } from 'lucide-react'

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('savi_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem('savi_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      easing: 'ease-out-cubic',
      offset: 100,
    })
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('savi_cart', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('savi_wishlist', JSON.stringify(wishlistItems));
    } catch {}
  }, [wishlistItems]);

  const handleAddToCart = (product, size = 'M', quantity = 1) => {
    if (!product) return;
    const itemName = product.name || product.title || 'Item';
    const itemSize = size || 'M';
    const itemQty = Number(quantity) || 1;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => (item.name || item.title) === itemName && item.selectedSize === itemSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + itemQty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          ...product,
          name: itemName,
          cartId: `${Date.now()}-${Math.random()}`,
          selectedSize: itemSize,
          quantity: itemQty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleToggleWishlist = (product) => {
    const exists = wishlistItems.find(item => item.id === product.id);
    if (exists) {
      setWishlistItems(wishlistItems.filter(item => item.id !== product.id));
    } else {
      setWishlistItems([...wishlistItems, product]);
    }
  };

  const handleRemoveFromCart = (cartId) => {
    setCartItems(cartItems.filter(item => item.cartId !== cartId));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const subtotal = cartItems.reduce((acc, item) => {
    const cleanPrice = parseFloat(String(item.price || '0').replace(/[^0-9.]/g, '')) || 0;
    return acc + (cleanPrice * (item.quantity || 1));
  }, 0);

  return (
    <div className='overflow-hidden relative bg-neutral-950 text-white'>
      <Hero 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalCartCount}
        wishlistCount={wishlistItems.length}
      />
      
      <div id="category-section">
        <Category onAddToCart={handleAddToCart} />
      </div>
      
      <Order />
      
      <div id="products">
        <Products 
          searchQuery={searchQuery} 
          onAddToCart={handleAddToCart}
          wishlistItems={wishlistItems}
          onToggleWishlist={handleToggleWishlist}
        />
      </div>

      <div id="collection-section">
        <Collection 
          onAddToCart={handleAddToCart}
          wishlistItems={wishlistItems}
          onToggleWishlist={handleToggleWishlist}
        />
      </div>

      <div id="deals">
        <Deals 
          onAddToCart={handleAddToCart}
          wishlistItems={wishlistItems}
          onToggleWishlist={handleToggleWishlist}
        />
      </div>

      <div id="footer">
        <Footer />
      </div>

      {isCartOpen && (
        <div className='fixed inset-0 z-50 overflow-hidden'>
          <div className='absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity' onClick={() => setIsCartOpen(false)} />
          <div className='absolute inset-y-0 right-0 max-w-full flex pl-10'>
            <div className='w-screen max-w-md bg-white shadow-2xl p-6 flex flex-col justify-between z-50 text-neutral-900'>
              <div>
                <div className='flex items-center justify-between pb-4 border-b border-gray-200'>
                  <div className='flex items-center gap-2'>
                    <ShoppingBag className='w-5 h-5 text-gray-900' />
                    <h2 className='text-lg font-bold text-gray-900'>Your Shopping Cart ({totalCartCount})</h2>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className='p-2 rounded-full hover:bg-gray-100 transition-colors'>
                    <X size={20} className='text-gray-700' />
                  </button>
                </div>

                {cartItems.length === 0 ? (
                  <div className='mt-8 text-center text-gray-500 py-12'>
                    <ShoppingBag className='w-16 h-16 mx-auto text-gray-300 mb-4 stroke-1' />
                    <p className='text-base font-medium text-gray-800'>Your cart is empty</p>
                    <p className='text-sm text-gray-500 mt-1'>Add some amazing fashion items to get started!</p>
                  </div>
                ) : (
                  <div className='mt-6 space-y-4 max-h-[60vh] overflow-y-auto pr-2'>
                    {cartItems.map((item) => (
                      <div key={item.cartId} className='flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100'>
                        <div className='w-16 h-16 rounded-xl bg-white p-2 border border-gray-200 flex items-center justify-center flex-shrink-0'>
                          <img src={item.image} alt={item.name} className='w-full h-full object-cover rounded-lg' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <h4 className='font-bold text-sm text-gray-900 truncate'>{item.name}</h4>
                          <p className='text-xs text-gray-500 mt-0.5'>Option: <span className='font-semibold text-gray-800'>{item.selectedSize}</span> | Qty: <span className='font-semibold text-gray-800'>{item.quantity}</span></p>
                          <p className='text-xs font-bold text-gray-900 mt-1'>{item.price}</p>
                        </div>
                        <button onClick={() => handleRemoveFromCart(item.cartId)} className='p-2 text-gray-400 hover:text-red-500 transition-colors'>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className='border-t border-gray-200 pt-4'>
                <div className='flex justify-between text-base font-medium text-gray-900 mb-4'>
                  <p>Subtotal</p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => {
                    if (cartItems.length === 0) alert('Your cart is empty!');
                    else { alert('Order placed successfully!'); setCartItems([]); setIsCartOpen(false); }
                  }}
                  className='w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg'
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isWishlistOpen && (
        <div className='fixed inset-0 z-50 overflow-hidden'>
          <div className='absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity' onClick={() => setIsWishlistOpen(false)} />
          <div className='absolute inset-y-0 right-0 max-w-full flex pl-10'>
            <div className='w-screen max-w-md bg-white shadow-2xl p-6 flex flex-col justify-between z-50 text-neutral-900'>
              <div>
                <div className='flex items-center justify-between pb-4 border-b border-gray-200'>
                  <div className='flex items-center gap-2'>
                    <Heart className='w-5 h-5 text-red-500 fill-red-500' />
                    <h2 className='text-lg font-bold text-gray-900'>Your Wishlist ({wishlistItems.length})</h2>
                  </div>
                  <button onClick={() => setIsWishlistOpen(false)} className='p-2 rounded-full hover:bg-gray-100 transition-colors'>
                    <X size={20} className='text-gray-700' />
                  </button>
                </div>

                {wishlistItems.length === 0 ? (
                  <div className='mt-8 text-center text-gray-500 py-12'>
                    <Heart className='w-16 h-16 mx-auto text-gray-300 mb-4 stroke-1' />
                    <p className='text-base font-medium text-gray-800'>Your wishlist is empty</p>
                    <p className='text-sm text-gray-500 mt-1'>Click the heart icon on any product to save it here!</p>
                  </div>
                ) : (
                  <div className='mt-6 space-y-4 max-h-[65vh] overflow-y-auto pr-2'>
                    {wishlistItems.map((item) => (
                      <div key={item.id} className='flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100'>
                        <div className='w-16 h-16 rounded-xl bg-white p-2 border border-gray-200 flex items-center justify-center flex-shrink-0'>
                          <img src={item.image} alt={item.name} className='w-full h-full object-cover rounded-lg' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <h4 className='font-bold text-sm text-gray-900 truncate'>{item.name}</h4>
                          <p className='text-xs font-bold text-gray-900 mt-1'>{item.price}</p>
                        </div>
                        <button 
                          onClick={() => {
                            handleAddToCart(item, item.options ? item.options[0] : 'M', 1);
                            handleToggleWishlist(item);
                          }}
                          className='bg-neutral-950 text-white px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors'
                        >
                          Move to Bag
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </div>
  )
}

export default App