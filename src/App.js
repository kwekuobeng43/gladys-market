

import React, { useState, useEffect } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('NEW');
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Detect if app is installed/standalone (PWA)
    const checkStandalone = () => {
      const isStandalonePWA = 
        window.matchMedia('(display-mode: standalone)').matches ||
        // @ts-ignore - iOS standalone property
        window.navigator.standalone === true ||
        document.referrer.includes('android-app://');
      
      setIsStandalone(isStandalonePWA);
      
      if (isStandalonePWA) {
        document.body.classList.add('has-mobile-nav');
      } else {
        document.body.classList.remove('has-mobile-nav');
      }
    };
    
    checkStandalone();
  }, []);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=1400&h=400&fit=crop',
      title: 'CHINCHINGA SPICE',
      subtitle: 'NEW FLAVOR - Hot & Crispy',
      price: 'GH₵ 45',
      badge: 'NEW'
    },
    {
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1400&h=400&fit=crop',
      title: 'JOLLOF FEAST',
      subtitle: 'Rice + Chicken + Drink',
      price: 'GH₵ 75',
      badge: 'COMBO'
    },
    {
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1400&h=400&fit=crop',
      title: 'FAMILY BUCKET',
      subtitle: 'Full Chicken + 2 Sides',
      price: 'GH₵ 120',
      badge: 'VALUE'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    {
      id: 1,
      name: 'FULL CHICKEN BUCKET',
      category: 'NEW',
      price: 80,
      description: 'Whole grilled chicken with special seasoning',
      image: '🍗',
      badge: 'BESTSELLER'
    },
    {
      id: 2,
      name: 'JOLLOF LOADED BOWL',
      category: 'NEW',
      price: 65,
      description: 'Jollof rice with chicken, plantain & coleslaw',
      image: '🍚',
      badge: 'NEW'
    },
    {
      id: 3,
      name: 'WAAKYE SPECIAL',
      category: 'NEW',
      price: 50,
      description: 'Traditional rice & beans with all the sides',
      image: '🍲',
      badge: 'POPULAR'
    },
    {
      id: 4,
      name: 'BANKU & TILAPIA COMBO',
      category: 'NEW',
      price: 75,
      description: 'Fresh grilled tilapia with hot pepper',
      image: '🐟',
      badge: 'SPECIAL'
    },
    {
      id: 5,
      name: 'BANKU & TILAPIA COMBO',
      category: 'NEW',
      price: 75,
      description: 'Fresh grilled tilapia with hot pepper',
      image: '🐟',
      badge: 'SPECIAL'
    },
    {
      id: 6,
      name: 'BANKU & TILAPIA COMBO',
      category: 'NEW',
      price: 75,
      description: 'Fresh grilled tilapia with hot pepper',
      image: '🐟',
      badge: 'SPECIAL'
    },
    {
      id: 7,
      name: 'BANKU & TILAPIA COMBO',
      category: 'NEW',
      price: 75,
      description: 'Fresh grilled tilapia with hot pepper',
      image: '🐟',
      badge: 'SPECIAL'
    },
    {
      id: 8,
      name: 'BANKU & TILAPIA COMBO',
      category: 'NEW',
      price: 75,
      description: 'Fresh grilled tilapia with hot pepper',
      image: '🐟',
      badge: 'SPECIAL'
    },
    {
      id: 9,
      name: 'QUARTER CHICKEN MEAL',
      category: 'MEALS',
      price: 55,
      description: 'Quarter chicken, chips & drink',
      image: '🍗'
    },
    {
      id: 10,
      name: 'HALF CHICKEN MEAL',
      category: 'MEALS',
      price: 65,
      description: 'Half chicken, jollof rice & coleslaw',
      image: '🍗'
    },
    {
      id: 11,
      name: 'FRIED RICE BOWL',
      category: 'MEALS',
      price: 45,
      description: 'Vegetable fried rice with chicken',
      image: '🍛'
    },
    {
      id: 12,
      name: 'BANKU & OKRO STEW',
      category: 'MEALS',
      price: 40,
      description: 'Traditional Ghanaian meal',
      image: '🍲'
    },
    {
      id: 13,
      name: 'CHIPS WITH GREEN SAUCE',
      category: 'SIDES',
      price: 20,
      description: 'Crispy fries with our signature sauce',
      image: '🍟'
    },
    {
      id: 14,
      name: 'KELEWELE',
      category: 'SIDES',
      price: 15,
      description: 'Spicy fried plantain',
      image: '🍌'
    },
    {
      id: 15,
      name: 'COLESLAW',
      category: 'SIDES',
      price: 10,
      description: 'Fresh cabbage salad',
      image: '🥗'
    },
    {
      id: 16,
      name: 'FRIED PLANTAIN',
      category: 'SIDES',
      price: 12,
      description: 'Sweet ripe plantain',
      image: '🍌'
    },
    {
      id: 17,
      name: "GLADYS' LEMONADE",
      category: 'DRINKS',
      price: 12,
      description: 'Refreshing homemade lemonade',
      image: '🍋'
    },
    {
      id: 18,
      name: 'OH MY! ICED TEA',
      category: 'DRINKS',
      price: 15,
      description: 'Signature iced tea with ginger',
      image: '🧋'
    },
    {
      id: 19,
      name: 'GINGER DRINK',
      category: 'DRINKS',
      price: 12,
      description: 'Spicy ginger refreshment',
      image: '🥤'
    },
    {
      id: 20,
      name: 'SOBOLO',
      category: 'DRINKS',
      price: 10,
      description: 'Traditional hibiscus drink',
      image: '🍹'
    },
    {
      id: 21,
      name: 'FRESH JUICE',
      category: 'DRINKS',
      price: 18,
      description: 'Seasonal fruit juice',
      image: '🧃'
    },
    {
      id: 22,
      name: 'MINERAL WATER',
      category: 'DRINKS',
      price: 5,
      description: 'Bottled water',
      image: '💧'
    }
  ];

  const categories = [ 'NEW', 'MEALS', 'SIDES', 'DRINKS', 'MENU'];
  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? {...c, quantity: c.quantity + 1} : c));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
  };

  const removeFromCart = (id) => {
    const existing = cart.find(c => c.id === id);
    if (existing && existing.quantity > 1) {
      setCart(cart.map(c => c.id === id ? {...c, quantity: c.quantity - 1} : c));
    } else {
      setCart(cart.filter(c => c.id !== id));
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      <link 
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      
      <style>{`
        .carousel-item { height: 400px; }
        .carousel-item img { height: 100%; object-fit: cover; }
        .menu-card { transition: transform 0.2s; }
        .menu-card:hover { transform: translateY(-5px); }
        
        body.has-mobile-nav {
          padding-bottom: 70px !important;
        }
      `}</style>

      <div className="min-vh-100 bg-white">
        {/* Header */}
        <nav className="navbar navbar-light bg-white shadow-sm sticky-top">
          <div className="container-fluid px-4">
            <a className="navbar-brand" href="#">
              <img src="/logo.jpg" alt="Gladys' Market" height="70" />
            </a>
            
            <div className="d-flex align-items-center gap-3">
              <div className="position-relative" role="button" onClick={() => setShowCart(!showCart)}>
                <img src="/bucket6.jpg" alt="Cart" height="50" />
                {cart.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
              
              <button 
                className="navbar-toggler d-md-none border-0" 
                onClick={() => setShowMenu(!showMenu)}
              >
                <span className="navbar-toggler-icon"></span>
              </button>
            </div>
          </div>
        </nav>

        {/* Sidebar Menu */}
        {showMenu && (
          <div className="offcanvas offcanvas-start show" tabIndex={-1}>
            <div className="offcanvas-header bg-primary text-white">
              <h5 className="offcanvas-title">
                <span className="me-2">👤</span>MENU
              </h5>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={() => setShowMenu(false)}
              ></button>
            </div>
            <div className="offcanvas-body p-0">
              <div className="list-group list-group-flush">
                <a href="#menu" className="list-group-item list-group-item-action fw-bold text-danger py-3">
                  OUR MENU
                </a>
                <a href="#location" className="list-group-item list-group-item-action fw-bold text-danger py-3">
                  STORE LOCATION
                </a>
                <a href="#" className="list-group-item list-group-item-action fw-bold text-danger py-3">
                  COUPON WALLET
                </a>
              </div>
              
              <div className="p-4 border-top mt-3">
                <p className="text-muted fw-bold small mb-3">MORE ABOUT US</p>
                <a href="#" className="d-block text-muted text-decoration-none py-2">Account</a>
                <a href="#" className="d-block text-muted text-decoration-none py-2">Gladys' Market</a>
                <a href="#" className="d-block text-muted text-decoration-none py-2">Contact Us</a>
                <a href="#" className="d-block text-muted text-decoration-none py-2">Legal</a>
                <a href="#" className="d-block text-muted text-decoration-none py-2">Store Locations</a>
              </div>
              
              <div className="d-flex justify-content-center gap-4 p-4 border-top">
                <a href="#" className="fs-4">📘</a>
                <a href="#" className="fs-4">📷</a>
                <a href="#" className="fs-4">✖️</a>
                <a href="#" className="fs-4">▶️</a>
              </div>
            </div>
          </div>
        )}
        {showMenu && <div className="offcanvas-backdrop fade show" onClick={() => setShowMenu(false)}></div>}

        {/* Order Section */}
        <div className="bg-light border-bottom">
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h2 className="fw-bold mb-1">HOW WOULD YOU LIKE TO ORDER TODAY?</h2>
                <p className="text-muted mb-0">Delivery & Pick up now available</p>
              </div>
              <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                <button className="btn btn-success btn-lg rounded-pill px-5">ORDER NOW</button>
              
              </div>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div id="promoCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            {slides.map((slide, index) => (
              <div key={index} className={`carousel-item ${currentSlide === index ? 'active' : ''}`}>
                <div 
                  className="d-flex align-items-center justify-content-center text-white position-relative"
                  style={{
                    height: '400px',
                    background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${slide.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="text-center">
                    {slide.badge && (
                      <span className="badge bg-danger rounded-pill px-3 py-2 mb-3">{slide.badge}</span>
                    )}
                    <h2 className="display-3 fw-bold">{slide.title}</h2>
                    <p className="fs-4">{slide.subtitle}</p>
                    <div className="display-5 fw-bold text-warning">{slide.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-indicators">
            {slides.map((s, index) => (
              <button
                key={index}
                type="button"
                className={currentSlide === index ? 'active' : ''}
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))}
          </div>
        </div>

        

        {/* Category Tabs */}
        <div id="menu" className="bg-white border-bottom sticky-top" style={{ top: '86px', zIndex: 1019 }}>
          <div className="container">
            <ul className="nav nav-pills justify-content-center flex-nowrap overflow-auto">
              {categories.map(category => (
                <li key={category} className="nav-item">
                  <button
                    className={`nav-link fw-bold px-4 py-3 ${activeCategory === category ? 'active' : 'text-secondary'}`}
                    style={{ 
                      backgroundColor: activeCategory === category ? '#F4D03F' : 'transparent',
                      border: 'none'
                    }}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

      












        {/* Menu Items */}
        <section className="container py-3">
          <h4 className="fw-bold mb-3" style={{ fontSize: '18px' }}>{activeCategory}</h4>
          
          <div className="row g-3">
            {filteredItems.map(item => (
              <div key={item.id} className="col-6 col-md-3">
                <div className="card menu-card shadow-sm border-0 position-relative" style={{ borderRadius: '12px' }}>
                  {item.badge && (
                    <span className="position-absolute top-0 end-0 m-2 badge bg-danger" style={{ fontSize: '8px', padding: '3px 6px', borderRadius: '4px' }}>
                      {item.badge}
                    </span>
                  )}
                  
                  <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '100px', borderRadius: '12px 12px 0 0' }}>
                    {item.image.endsWith('.jpg') || item.image.endsWith('.png') ? (
                      <img 
                        src={`/${item.image}`} 
                        alt={item.name}
                        className="img-fluid"
                        style={{ maxHeight: '85px' }}
                      />
                    ) : (
                      <span style={{ fontSize: '3rem' }}>{item.image}</span>
                    )}
                  </div>
                  
                  <div className="card-body p-2 text-center">
                    <h6 className="card-title fw-bold mb-1" style={{ fontSize: '12px', lineHeight: '1.3' }}>{item.name}</h6>
                    <p className="card-text text-muted mb-2" style={{ fontSize: '9px', lineHeight: '1.2' }}>{item.description}</p>
                    <div className="fw-bold text-dark mb-2" style={{ fontSize: '14px' }}>GH₵{item.price.toFixed(2)}</div>
                    <button 
                      className="btn btn-success btn-sm rounded-pill px-3"
                      onClick={() => addToCart(item)}
                      style={{ fontSize: '11px', padding: '6px 20px' }}
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>



        {/* Cart Sidebar */}
        {showCart && (
          <>
            <div className="offcanvas offcanvas-end show" tabIndex={-1} style={{ width: '100%', maxWidth: '500px' }}>
              <div className="offcanvas-header bg-dark text-white">
                <h3 className="offcanvas-title fw-bold">MY CART</h3>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowCart(false)}
                ></button>
              </div>
              
              <div className="offcanvas-body">
                {cart.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <div className="display-1 mb-3">🛒</div>
                    <p className="fs-5 fw-semibold">Your cart is empty</p>
                  </div>
                ) : (
                  <>
                    {cart.map(item => (
                      <div key={item.id} className="card mb-3 border-0 bg-light">
                        <div className="card-body">
                          <div className="d-flex gap-3">
                            <div className="bg-white rounded p-2 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                              {item.image.endsWith('.jpg') || item.image.endsWith('.png') ? (
                                <img 
                                  src={`/${item.image}`} 
                                  alt={item.name}
                                  style={{ maxWidth: '60px', maxHeight: '60px' }}
                                />
                              ) : (
                                <span className="fs-1">{item.image}</span>
                              )}
                            </div>
                            
                            <div className="flex-grow-1">
                              <h6 className="fw-bold mb-1">{item.name}</h6>
                              <p className="text-muted small mb-2">GH₵{item.price.toFixed(2)} each</p>
                              
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="btn-group" role="group">
                                  <button 
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => removeFromCart(item.id)}
                                  >
                                    −
                                  </button>
                                  <button className="btn btn-sm btn-outline-secondary" disabled>
                                    {item.quantity}
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-outline-success"
                                    onClick={() => addToCart(item)}
                                  >
                                    +
                                  </button>
                                </div>
                                <span className="fw-bold text-danger">
                                  GH₵{(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="border-top pt-3 mt-3">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="fs-4 fw-bold">Total:</span>
                        <span className="display-6 fw-bold text-danger">GH₵{total.toFixed(2)}</span>
                      </div>
                      <button className="btn btn-danger btn-lg w-100 rounded-pill mb-2">
                        CHECKOUT
                      </button>
                      <button 
                        className="btn btn-light w-100 rounded-pill"
                        onClick={() => setCart([])}
                      >
                        Clear Cart
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="offcanvas-backdrop fade show" onClick={() => setShowCart(false)}></div>
          </>
        )}

        {/* Footer - Show everywhere EXCEPT installed app */}
        {!isStandalone && (
          <footer className="bg-dark text-white text-center py-5 mt-5">
            <h4 className="display-6 fw-bold mb-2">Gladys' Market</h4>
            <p className="text-muted mb-3">Serving delicious food with love</p>
            <p className="text-secondary small">© 2024 Gladys' Market. All rights reserved.</p>
          </footer>
        )}

        {/* Mobile Bottom Navigation - ONLY show in installed app */}
        {isStandalone && (
          <nav className="position-fixed bottom-0 start-0 end-0 bg-white shadow-lg" style={{ zIndex: 1050 }}>
            <div className="d-flex">
              <button className="flex-fill text-center py-3 border-0 bg-danger text-white">
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto 4px' }}>
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
                <span className="d-block small fw-semibold">Home</span>
              </button>
              
              <a href="#menu" className="flex-fill text-center py-3 text-decoration-none text-secondary border-0 bg-transparent">
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto 4px' }}>
                  <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.86-7.01L19.42 4h-.01l-1.1 2-2.76 5H8.53l-.13-.27L6.16 6l-.95-2-.94-2H1v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/>
                </svg>
                <span className="d-block small fw-semibold">Menu</span>
              </a>
              
              <button className="flex-fill text-center py-3 text-decoration-none text-secondary border-0 bg-transparent position-relative" onClick={() => setShowCart(true)}>
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto 4px' }}>
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                {cart.length > 0 && (
                  <span 
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                    style={{ fontSize: '10px', padding: '2px 6px' }}
                  >
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
                <span className="d-block small fw-semibold">Cart</span>
              </button>
              
              <button className="flex-fill text-center py-3 text-decoration-none text-secondary border-0 bg-transparent">
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px', display: 'block', margin: '0 auto 4px' }}>
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
                <span className="d-block small fw-semibold">Account</span>
              </button>
            </div>
          </nav> 
        )}
      </div>
    </>
  );
}

export default App;