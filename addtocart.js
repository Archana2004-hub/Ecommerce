function addToCart(name, price) {
    const cart=localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [];
    cart.push({name, price});
    localStorage.setItem('cart', JSON.stringify(cart)); 
    
}