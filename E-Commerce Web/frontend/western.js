let cart = [];

const addCartButtons = document.querySelectorAll('.add-cart-btn');
const cartCount = document.getElementById('cart-count');

addCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const product = {
      name: card.querySelector('.card-title').innerText,
      price: card.querySelector('.card-price').innerText,
      img: card.querySelector('img').src
    };

    const exists = cart.find(item => item.name === product.name);
    if (!exists) {
      cart.push(product);
      button.innerText = 'Remove from Cart';
      button.style.backgroundColor = 'red';
    } else {
      cart = cart.filter(item => item.name !== product.name);
      button.innerText = 'Add to Cart';
      button.style.backgroundColor = 'pink';
    }

    cartCount.innerText = cart.length;
    console.log('Cart:', cart);
  });
});
