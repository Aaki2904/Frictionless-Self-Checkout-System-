// store.js
const products = {
    'ZUDIO': {
        'ZD101': { name: 'Zudio T-Shirt', price: 599 },
        'ZD102': { name: 'Zudio Jeans', price: 1299 },
        'ZD103': { name: 'Zudio Hoodie', price: 999 }
    },
    'H&M': {
        'HM201': { name: 'H&M Shirt', price: 799 },
        'HM202': { name: 'H&M Jacket', price: 1499 },
        'HM203': { name: 'H&M Jeans', price: 1199 }
    },
    'ZARA': {
        'ZR301': { name: 'Zara Shirt', price: 1299 },
        'ZR302': { name: 'Zara Jacket', price: 1999 },
        'ZR303': { name: 'Zara T-Shirt', price: 999 }
    },
    'Reliance Trends': {
        'RT401': { name: 'Reliance Shirt', price: 499 },
        'RT402': { name: 'Reliance Jeans', price: 899 }
    },
    'Pantaloons': {
        'PT501': { name: 'Pantaloons Shirt', price: 699 },
        'PT502': { name: 'Pantaloons Jacket', price: 1399 }
    },
    'MAX': {
        'MX601': { name: 'Max T-Shirt', price: 399 },
        'MX602': { name: 'Max Hoodie', price: 799 }
    },
    'Westside': {
        'WS701': { name: 'Westside Shirt', price: 899 },
        'WS702': { name: 'Westside Trousers', price: 1199 }
    },
    'Lifestyle': {
        'LS801': { name: 'Lifestyle Shirt', price: 999 },
        'LS802': { name: 'Lifestyle Jeans', price: 1499 }
    },
    'UNIQLO': {
        'UQ901': { name: 'Uniqlo Jacket', price: 1799 },
        'UQ902': { name: 'Uniqlo T-Shirt', price: 999 }
    },
    'Decathlon': {
        'DC1001': { name: 'Decathlon Sports T-Shirt', price: 699 },
        'DC1002': { name: 'Decathlon Jacket', price: 1599 }
    }
};

let cart = [];
let currentStore = new URLSearchParams(window.location.search).get('store');
document.getElementById('storeTitle').innerText = currentStore;

const html5QrCode = new Html5Qrcode("reader");

document.getElementById('scanBtn').addEventListener('click', () => {
    const reader = document.getElementById('reader');
    reader.style.display = 'block';
    html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        onScanSuccess
    );
});

function onScanSuccess(decodedText) {
    addItemToCart(decodedText);
    html5QrCode.stop();
    document.getElementById('reader').style.display = 'none';
}

function addManualItem() {
    const code = document.getElementById('manualCode').value;
    addItemToCart(code);
    document.getElementById('manualCode').value = '';
}

function addItemToCart(code) {
    const storeProducts = products[currentStore];
    if (storeProducts && storeProducts[code]) {
        cart.push({ code, ...storeProducts[code] });
        renderCart();
    } else {
        alert('Invalid item code');
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - ₹${item.price} <button class="remove-btn" onclick="removeItem(${index})">Remove</button>`;
        cartItems.appendChild(li);
    });
    document.getElementById('total').innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

document.getElementById('payBtn').addEventListener('click', () => {

    if (cart.length === 0) return;

    document.getElementById('loading').style.display = 'block';

    auth.onAuthStateChanged(user => {

        if (!user) {
            alert("User not logged in!");
            document.getElementById('loading').style.display = 'none';
            return;
        }

        const bill = {
            date: new Date(),
            store: currentStore,
            items: cart,
            total: parseInt(document.getElementById('total').innerText),
            status: 'PAID'
        };

        db.collection('users')
          .doc(user.uid)
          .collection('bills')
          .add(bill)
          .then(() => {
              alert('Payment successful! Bill saved.');
              cart = [];
              renderCart();
              document.getElementById('loading').style.display = 'none';
          })
          .catch(error => {
              alert("Error: " + error.message);
              document.getElementById('loading').style.display = 'none';
          });

    });

});
