import { useState, useEffect } from 'react'
import './App.css'

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [activeTab, setActiveTab] = useState('perro')
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const [showSuccessAlert, setShowSuccessAlert] = useState(false)
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [cartItems, setCartItems] = useState([])

    // Manejar login
    const handleLogin = (e) => {
        e.preventDefault()
        setIsLoggedIn(true)
        setIsLoginModalOpen(false)
        alert('¡Inicio de sesión exitoso!')
    }

    // Manejar logout
    const handleLogout = () => {
        setIsLoggedIn(false)
        alert('Has cerrado sesión correctamente')
    }

    // Manejar envío de formulario de turnos
    const handleBookingSubmit = (e) => {
        e.preventDefault()
        if (!isLoggedIn) {
        setIsLoginModalOpen(true)
        return
        }
        setShowSuccessAlert(true)
        e.target.reset()
        
        setTimeout(() => {
        setShowSuccessAlert(false)
        }, 3000)
    }

    // Agregar al carrito
    const handleCheckout = () => {
    if (!isLoggedIn) {
    setIsCartOpen(false);
    setIsLoginModalOpen(true);
    return;
    }

    alert('¡Compra realizada con éxito! Gracias por tu compra.');
    setCartItems([]); // Vaciar carrito
    setIsCartOpen(false); // Cerrar carrito
    }

    const handleAddToCart = (productName, productPrice, productImage) => {
        if (!isLoggedIn) {
            setIsLoginModalOpen(true)
            return
        }

        const newItem = {
            id: Date.now(),
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        }

        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.name === productName)
            if (existingItem) {
                return prevItems.map(item =>
                    item.name === productName
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            } else {
                return [...prevItems, newItem]
            }
        })

        // Feedback visual
        const button = document.querySelector(`button:contains("${productName}")`)
        if (button) {
            const originalText = button.textContent
            button.textContent = '✓ Agregado'
            button.style.backgroundColor = '#10b981'
            
            setTimeout(() => {
                button.textContent = originalText
                button.style.backgroundColor = ''
            }, 2000)
        }
    }

    // Remover item del carrito
    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
    }

    // Actualizar cantidad
    const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return
    
        setCartItems(prevItems =>
        prevItems.map(item =>
        item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
        )
    )
    }

    // Calcular total
    const getCartTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = parseFloat(item.price.replace('$', '').replace('.', '').replace(',', '.'))
            return total + (price * item.quantity)
        }, 0)
    }

    // Establecer fecha mínima
    useEffect(() => {
        const dateInput = document.getElementById('date')
        if (dateInput) {
        const today = new Date().toISOString().split('T')[0]
        dateInput.setAttribute('min', today)
        }
    }, [])

    return (
        <>
        {/* Navbar */}
        <nav class="navbar">
            <div class="container">
            <div class="nav-content">
                <div class="logo-section">
                <div class="logo">
                    <img src="img/logo.png" alt="Logo Veterinaria Manuelita" />
                </div>
                <div class="logo-text">
                    <h1 class="logo-title">Veterinaria Manuelita</h1>
                    <p class="logo-subtitle">Cuidamos a tu mascota</p>
                </div>
                </div>

                <div class="nav-links">
                <a href="#home" class="nav-link">Inicio</a>
                <a href="#catalog" class="nav-link">Tienda Online</a>
                <a href="#appointments" class="nav-link">Turnos</a>
                <a href="#about" class="nav-link">Sobre Nosotros</a>
                <a href="#contact" class="nav-link">Contacto</a>
                </div>

                <div class="nav-actions">

                    <button className="btn btn-outline cart-btn" onClick={() => setIsCartOpen(true)}>
                        🛒 Carrito {cartItems.length > 0 && `(${cartItems.length})`}
                    </button>
                    {!isLoggedIn ? (
                    <button class="btn btn-primary"onClick={() => setIsLoginModalOpen(true)}>
                        Iniciar Sesión
                    </button>
                    ) : (
                    <button class="btn btn-outline" onClick={handleLogout}>
                        Cerrar Sesión
                    </button>
                )}
                <button class="btn-menu" onClick={() => setIsMobileMenuOpen(true)}>
                    ☰
                </button>
                </div>
            </div>
            </div>
        </nav>

        {/* Menú móvil */}
        <div class={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <div class="mobile-menu-content">
            <div class="mobile-menu-header">
                <h3>Menú</h3>
                <button class="btn-close" onClick={() => setIsMobileMenuOpen(false)}>
                    ×
                </button>
            </div>
            <div class="mobile-menu-links">
                <a href="#home" class="mobile-link">Inicio</a>
                <a href="#catalog" class="mobile-link">Tienda Online</a>
                <a href="#appointments" class="mobile-link">Turnos</a>
                <a href="#about" class="mobile-link">Sobre Nosotros</a>
                <a href="#contact" class="mobile-link">Contacto</a>
            </div>
            <div class="mobile-menu-footer">
                <div class="mobile-contact">
                <div class="contact-item">
                    <span>📞</span>
                    <span>(011) 4567-8910</span>
                </div>
                <div class="contact-item">
                    <span>📍</span>
                    <span>Av. Corrientes 1234, CABA</span>
                </div>
                </div>
            </div>
            </div>
        </div>

        {/* Modal de Login */}
        <div class={`modal ${isLoginModalOpen ? 'active' : ''}`} onClick={() => setIsLoginModalOpen(false)}>
            <div class="modal-content" onClick={(e) => e.stopPropagation()}>
            <div class="modal-header">
                <h3>Iniciar Sesión</h3>
                <button 
                class="modal-close"
                onClick={() => setIsLoginModalOpen(false)}
                >
                ×
                </button>
            </div>
            <form onSubmit={handleLogin}>
                <div class="form-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input type="email" id="email" class="form-input" placeholder="tu@email.com" required />
                </div>
                <div class="form-group">
                <label htmlFor="password">Contraseña</label>
                <input type="password" id="password" class="form-input" placeholder="••••••••" required />
                </div>
                <button type="submit" class="btn btn-primary btn-full">Iniciar Sesión</button>
                <p class="text-center text-sm text-muted" style={{marginTop: '16px'}}>
                ¿No tienes cuenta? Puedes registrarte llamando al (011) 4567-8910
                </p>
            </form>
            </div>
        </div>

        {/* Modal del Carrito */}
        <div className={`modal ${isCartOpen ? 'active' : ''}`} onClick={() => setIsCartOpen(false)}>
            <div className="modal-content cart-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>🛒 Tu Carrito de Compras</h3>
                    <button className="modal-close" onClick={() => setIsCartOpen(false)}>
                        ×
                    </button>
                </div>
    
                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Tu carrito está vacío</p>
                            <button className="btn btn-primary" onClick={() => {
                                setIsCartOpen(false)
                                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
                                }}>
                                Ir a la Tienda
                            </button>
                        </div>
                    ) : (
                    <>
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <p className="cart-item-price">{item.price}</p>
                                    <div className="cart-item-controls">
                                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                            -
                                        </button>
                                        <span className="quantity">{item.quantity}</span>
                                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            +
                                        </button>
                                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                        
                    <div className="cart-total">
                        <h4>Total: ${getCartTotal().toLocaleString('es-AR', { minimumFractionDigits: 2 })}</h4>
                    </div>
                    
                    <div className="cart-actions">
                        <button className="btn btn-outline" onClick={() => setCartItems([])}>
                            Vaciar Carrito
                        </button>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleCheckout}>
                            {isLoggedIn ? 'Finalizar Compra' : 'Iniciar Sesión para Comprar'}
                        </button>
                    </div>
                    </>
                    )}
                </div>
            </div>
        </div>

        <main>
            {/* Desc Section */}
            <section id="home" class="desc">
            <div class="container">
                <div class="desc-image">
                    <img src="img/banner.png" alt="Veterinaria Manuelita - Fachada" />
                </div>
                <div class="desc-content">

                <div class="desc-title">
                    <h1>Veterinaria Manuelita</h1>
                    <p class="desc-text">
                    Más de 20 años cuidando la salud y bienestar de tus mascotas. 
                    Ofrecemos atención veterinaria integral, productos de calidad y 
                    el amor que tu compañero peludo merece.
                    </p>
                    <div class="desc-buttons">
                    <a href="#appointments" class="btn btn-primary btn-lg">Reservar Turno</a>
                    <a href="#catalog" class="btn btn-outline btn-lg">Ver Tienda</a>
                    </div>
                </div>
                </div>
            </div>
            </section>

            {/* Sección de Tienda */}
            <section id="catalog" class="catalog">
            <div class="container">
                <div class="section-header">
                <h2>Tienda Online</h2>
                <p class="section-description">
                    Encuentra todo lo que tu mascota necesita en nuestra tienda online. 
                    Productos de calidad para el cuidado y bienestar de tus compañeros.
                </p>
                </div>

                <div class="tabs">
                <div class="tab-list">
                    <button 
                    class={`tab-button ${activeTab === 'perro' ? 'active' : ''}`}
                    onClick={() => setActiveTab('perro')}
                    >
                    🐕 Perros
                    </button>
                    <button 
                    class={`tab-button ${activeTab === 'gato' ? 'active' : ''}`}
                    onClick={() => setActiveTab('gato')}
                    >
                    🐱 Gatos
                    </button>
                    <button 
                    class={`tab-button ${activeTab === 'otros' ? 'active' : ''}`}
                    onClick={() => setActiveTab('otros')}
                    >
                    🐹 Otros
                    </button>
                </div>

                {/* Tab de Perros */}
                <div class={`tab-content ${activeTab === 'perro' ? 'active' : ''}`}>
                    <div class="product-grid">
                    <div class="product-card">
                        <img src="img/pelota.webp" alt="Pelota de Goma Resistente" />
                        <div class="product-content">
                            <div class="product-header">
                                <h3>Pelota de Goma Resistente</h3>
                                <span class="badge">Juguetes</span>
                            </div>
                            <p class="product-description">Pelota resistente para perros grandes</p>
                            <p class="product-price">$1.500,00</p>
                            </div>
                            <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                                const productCard = e.target.closest('.product-card')
                                const productName = productCard.querySelector('h3').textContent
                                const productPrice = productCard.querySelector('.product-price').textContent
                                const productImage = productCard.querySelector('img').src
                                handleAddToCart(productName, productPrice, productImage)
                                }}>
                                Agregar al Carrito
                            </button>
                        </div>

                    <div class="product-card">
                        <img src="img/comidaP.webp" alt="Alimento Premium Adulto" />
                        <div class="product-content">
                        <div class="product-header">
                            <h3>Alimento Premium Adulto</h3>
                            <span class="badge">Alimentos</span>
                        </div>
                        <p class="product-description">Alimento completo para perros adultos</p>
                        <p class="product-price">$8.500,00</p>
                        </div>
                        <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                            const productCard = e.target.closest('.product-card')
                            const productName = productCard.querySelector('h3').textContent
                            const productPrice = productCard.querySelector('.product-price').textContent
                            const productImage = productCard.querySelector('img').src
                            handleAddToCart(productName, productPrice, productImage)
                            }}>
                            Agregar al Carrito
                        </button>
                    </div>

                    <div class="product-card">
                        <img src="img/AntiP.jpg" 
                            alt="Antiparasitario Mensual" />
                        <div class="product-content">
                        <div class="product-header">
                            <h3>Antiparasitario Mensual</h3>
                            <span class="badge">Medicamentos</span>
                        </div>
                        <p class="product-description">Alimento completo para gatos</p>
                        <p class="product-price">$3.200,00</p>
                        </div>
                        <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                            const productCard = e.target.closest('.product-card')
                            const productName = productCard.querySelector('h3').textContent
                            const productPrice = productCard.querySelector('.product-price').textContent
                            const productImage = productCard.querySelector('img').src
                            handleAddToCart(productName, productPrice, productImage)
                            }}>
                            Agregar al Carrito
                        </button>
                    </div>
                    </div>
                </div>

                {/* Tab de Gatos */}
                <div class={`tab-content ${activeTab === 'gato' ? 'active' : ''}`}>
                    <div class="product-grid">
                    <div class="product-card">
                        <img src="img/alimentoG.jpeg" 
                            alt="Alimento Premium Gato" />
                        <div class="product-content">
                        <div class="product-header">
                            <h3>Alimento Premium Gato</h3>
                            <span class="badge">Alimentos</span>
                        </div>
                        <p class="product-description">Juguete suave con hierba gatera</p>
                        <p class="product-price">$850,00</p>
                        </div>
                        <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                            const productCard = e.target.closest('.product-card')
                            const productName = productCard.querySelector('h3').textContent
                            const productPrice = productCard.querySelector('.product-price').textContent
                            const productImage = productCard.querySelector('img').src
                            handleAddToCart(productName, productPrice, productImage)
                            }}>
                            Agregar al Carrito
                        </button>
                    </div>

                    <div class="product-card">
                        <img src="img/arena.webp" 
                            alt="Arena Sanitaria Premium" />
                        <div class="product-content">
                        <div class="product-header">
                            <h3>Arena Sanitaria Premium</h3>
                            <span class="badge">Accesorios</span>
                        </div>
                        <p class="product-description">Arena aglomerante sin olor</p>
                        <p class="product-price">$2.800,00</p>
                        </div>
                        <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                            const productCard = e.target.closest('.product-card')
                            const productName = productCard.querySelector('h3').textContent
                            const productPrice = productCard.querySelector('.product-price').textContent
                            const productImage = productCard.querySelector('img').src
                            handleAddToCart(productName, productPrice, productImage)
                            }}>
                            Agregar al Carrito
                        </button>
                    </div>
                    </div>
                </div>

                {/* Tab de Otros */}
                <div class={`tab-content ${activeTab === 'otros' ? 'active' : ''}`}>
                    <div class="product-grid">
                    <div class="product-card">
                        <img src="img/alimentoC.png" 
                            alt="Alimento para Conejos" />
                        <div class="product-content">
                        <div class="product-header">
                            <h3>Alimento para Conejos</h3>
                            <span class="badge">Alimentos</span>
                        </div>
                        <p class="product-description">Pellets nutritivos para conejos</p>
                        <p class="product-price">$1.800,00</p>
                        </div>
                        <button className="btn btn-primary btn-sm btn-full" onClick={(e) => {
                            const productCard = e.target.closest('.product-card')
                            const productName = productCard.querySelector('h3').textContent
                            const productPrice = productCard.querySelector('.product-price').textContent
                            const productImage = productCard.querySelector('img').src
                            handleAddToCart(productName, productPrice, productImage)
                            }}>
                            Agregar al Carrito
                        </button>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </section>

            {/* Sección de Turnos */}
            <section id="appointments" class="appointments">
            <div class="container">
                <div class="appointments-wrapper">
                {!isLoggedIn ? (
                    <div class="login-required">
                    <div class="icon-calendar">
                        <img src="img/calendario.png" alt="Calendario" />
                    </div>
                    <h2>Reservar Turno</h2>
                    <p class="text-muted">Para solicitar un turno, necesitas iniciar sesión en tu cuenta</p>
                    
                    <div class="login-card">
                        <div class="icon-user">
                        <img src="img/usuario.png" alt="Usuario" />
                        </div>
                        <h3>Inicia Sesión</h3>
                        <p class="text-muted">Accede a tu cuenta para gestionar tus turnos y el historial de tus mascotas</p>
                        <button 
                        class="btn btn-primary btn-lg btn-full"
                        onClick={() => setIsLoginModalOpen(true)}
                        >
                        Iniciar Sesión
                        </button>
                        <p class="text-sm text-muted">¿No tienes cuenta? Puedes registrarte llamando al (011) 4567-8910</p>
                    </div>
                    </div>
                ) : (
                    <div class="appointment-form">
                    <div class="section-header">
                        <div class="icon-calendar">
                            <img src="img/calendario.png" alt="" />
                        </div>
                        <h2>Reservar Turno</h2>
                        <p class="section-description">Completa el formulario para solicitar un turno para tu mascota</p>
                    </div>

                    {showSuccessAlert && (
                        <div class="alert alert-success">
                        ¡Turno solicitado exitosamente! Te contactaremos pronto para confirmarlo.
                        </div>
                    )}

                    <div class="card">
                        <div class="card-header">
                        <h3>Información del Turno</h3>
                        <p class="text-muted">Completa todos los campos para procesar tu solicitud</p>
                        </div>
                        <form onSubmit={handleBookingSubmit}>
                        <div class="form-grid">
                            <div class="form-group">
                            <label htmlFor="petName">Nombre de la mascota</label>
                            <input type="text" id="petName" class="form-input" placeholder="Ej: Firulais" required />
                            </div>
                            <div class="form-group">
                            <label htmlFor="petType">Tipo de mascota</label>
                            <select id="petType" class="form-input" required>
                                <option value="">Selecciona el tipo</option>
                                <option value="perro">Perro</option>
                                <option value="gato">Gato</option>
                                <option value="conejo">Conejo</option>
                                <option value="hamster">Hámster</option>
                                <option value="ave">Ave</option>
                                <option value="otro">Otro</option>
                            </select>
                            </div>
                        </div>

                        <div class="form-grid">
                            <div class="form-group">
                            <label htmlFor="ownerName">Nombre del propietario</label>
                            <input type="text" id="ownerName" class="form-input" placeholder="Tu nombre completo" required />
                            </div>
                            <div class="form-group">
                            <label htmlFor="phone">Teléfono</label>
                            <input type="tel" id="phone" class="form-input" placeholder="(011) 1234-5678" required />
                            </div>
                        </div>

                        <div class="form-grid">
                            <div class="form-group">
                            <label htmlFor="date">Fecha preferida</label>
                            <input type="date" id="date" class="form-input" required />
                            </div>
                            <div class="form-group">
                            <label htmlFor="time">Horario preferido</label>
                            <select id="time" class="form-input" required>
                                <option value="">Selecciona horario</option>
                                <option value="09:00">09:00</option>
                                <option value="10:00">10:00</option>
                                <option value="11:00">11:00</option>
                                <option value="14:00">14:00</option>
                                <option value="15:00">15:00</option>
                                <option value="16:00">16:00</option>
                                <option value="17:00">17:00</option>
                            </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label htmlFor="reason">Motivo de la consulta</label>
                            <textarea id="reason" class="form-input" rows="4" placeholder="Describe brevemente el motivo de la consulta..." required></textarea>
                        </div>

                        <button type="submit" class="btn btn-primary btn-lg btn-full">
                            <img src="img/reloj-tres.png" alt="" />
                            Solicitar Turno
                        </button>
                        </form>
                    </div>
                    </div>
                )}
                </div>
            </div>
            </section>

            {/* About Section */}
            <section id="about" class="about">
            <div class="container">
                <div class="section-header">
                <h2>Sobre Nosotros</h2>
                <p class="section-description">
                    Conoce la historia de Veterinaria Manuelita y nuestro compromiso 
                    con la salud y bienestar de tus mascotas.
                </p>
                </div>

                <div class="about-content">
                    <div class="about-text">
                        <h3>Nuestra Historia</h3>
                        <p class="text-muted">
                        Veterinaria Manuelita nació en 2003 con el sueño de brindar atención 
                        veterinaria de excelence en el corazón de Buenos Aires. Fundada por 
                        la Dra. María Elena Rodríguez, nuestra clínica se ha convertido en 
                        un referente de confianza para miles de familias.
                        </p>
                        <p class="text-muted">
                        A lo largo de más de 20 años, hemos crecido no solo en tamaño, 
                        sino también en experiencia y tecnología, siempre manteniendo 
                        nuestro compromiso fundamental: tratar a cada mascota como si 
                        fuera parte de nuestra propia familia.
                        </p>
                        <div class="badges">
                        <span class="badge">🏆 +20 años de experiencia</span>
                        <span class="badge">👥 +5,000 familias atendidas</span>
                        <span class="badge">❤️ Atención personalizada</span>
                    </div>
                </div>

                <div class="about-images">
                    <img src="img/fachada.png" alt="Equipo de Veterinaria Manuelita" />
                    <img src="img/gato.jpeg" alt="Instalaciones de Veterinaria Manuelita" />
                </div>
                </div>

                <div class="contact-info">
                <h3 class="text-center">Información de Contacto</h3>
                <div class="info-cards">
                    <div class="info-card">
                    <div class="info-icon">
                        <img src="img/marcador-de-mapa.png" alt="" />
                    </div>
                    <h4>Ubicación</h4>
                    <p class="text-sm text-muted">Av. Corrientes 1234</p>
                    <p class="text-sm text-muted">Ciudad Autónoma de Buenos Aires</p>
                    <p class="text-sm text-muted">Argentina (C1043AAR)</p>
                    </div>

                    <div class="info-card">
                    <div class="info-icon">
                        <img src="img/llamada-telefonica.png" alt="" />
                    </div>
                    <h4>Contacto</h4>
                    <p class="text-sm text-muted">📞 (011) 4567-8910</p>
                    <p class="text-sm text-muted">📱 (011) 15-2345-6789</p>
                    <p class="text-sm text-muted">✉️ info@veterinariamanuelita.com.ar</p>
                    </div>

                    <div class="info-card">
                    <div class="info-icon">
                        <img src="img/reloj-tres.png" alt="" />
                    </div>
                    <h4>Horarios</h4>
                    <p class="text-sm text-muted">Lunes a Viernes: 9:00 - 18:00</p>
                    <p class="text-sm text-muted">Sábados: 9:00 - 14:00</p>
                    <p class="text-sm text-muted">Domingos: Cerrado</p>
                    <p class="text-sm" style={{color: '#dc2626', marginTop: '8px'}}>🚨 Emergencias 24hs</p>
                    </div>
                </div>

                <div class="social-media">
                    <h4>Síguenos en Redes Sociales</h4>
                    <div class="social-links">
                    <a href="#" class="social-link">📘 Facebook</a>
                    <a href="#" class="social-link">📷 Instagram</a>
                    <a href="#" class="social-link">💬 WhatsApp</a>
                    </div>
                </div>
                </div>
            </div>
            </section>
        </main>

        {/* Footer */}
        <footer id="contact" class="footer">
            <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                <div class="footer-logo">
                    <img src="img/logo2.png" alt="" />
                    <h3>Veterinaria Manuelita</h3>
                </div>
                <p class="footer-text">
                    Más de 20 años cuidando la salud y bienestar de tus mascotas 
                    con amor, profesionalismo y tecnología de vanguardia.
                </p>
                </div>

                <div class="footer-section">
                <h4>Enlaces Rápidos</h4>
                <ul class="footer-links">
                    <li><a href="#home">Inicio</a></li>
                    <li><a href="#catalog">Tienda Online</a></li>
                    <li><a href="#appointments">Reservar Turno</a></li>
                    <li><a href="#about">Sobre Nosotros</a></li>
                </ul>
                </div>

                <div class="footer-section">
                <h4>Contacto</h4>
                <ul class="footer-contact">
                    <li>📞 (011) 4567-8910</li>
                    <li>✉️ info@veterinariamanuelita.com.ar</li>
                    <li>📍 Av. Corrientes 1234, CABA</li>
                </ul>
                </div>

                <div class="footer-section">
                <h4>Horarios</h4>
                <p class="footer-text">Lun - Vie: 9:00 - 18:00</p>
                <p class="footer-text">Sáb: 9:00 - 14:00</p>
                <p class="footer-text">Dom: Cerrado</p>
                <div class="emergency-box">
                    <strong>🚨 Emergencias 24hs</strong><br/>
                    (011) 15-2345-6789
                </div>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="social-links">
                <a href="#">📘 Facebook</a>
                <a href="#">📷 Instagram</a>
                <a href="#">💬 WhatsApp</a>
                </div>
                <p class="copyright">© 2025 Veterinaria Manuelita. Todos los derechos reservados.</p>
            </div>
            </div>
        </footer>
        </>
    )
}

export default App
