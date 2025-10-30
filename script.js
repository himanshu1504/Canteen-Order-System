const menu = {
    'samosa': 15.00,
    'chai': 10.00,
    'chips': 20.00,
    'chocolate': 50.00,
    'pani': 10.00,
    'biscuit': 15.00,
    'sweets': 30.00
};

let currentOrder = [];

function loadMenu() {
    const menuDiv = document.getElementById('menu');
    for (const item in menu) {
        const displayName = item.charAt(0).toUpperCase() + item.slice(1);
        
        const button = document.createElement('button');
        button.className = 'menu-item-button';
        button.textContent = `${displayName} (₹${menu[item].toFixed(2)})`;
        button.onclick = () => addItem(item);
        menuDiv.appendChild(button);
    }
}

function addItem(itemName) {
    const itemPrice = menu[itemName];
    
    let quantity = prompt(`Enter quantity for ${itemName}:`, 1);

    if (quantity === null || isNaN(quantity) || quantity <= 0) {
        alert("Invalid quantity. Order cancelled for this item.");
        return;
    }

    quantity = parseInt(quantity);
    const subtotal = itemPrice * quantity;

    const existingItem = currentOrder.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.subtotal += subtotal;
    } else {
        currentOrder.push({
            name: itemName,
            quantity: quantity,
            price: itemPrice,
            subtotal: subtotal
        });
    }

    renderCart();
}

function renderCart() {
    const cartItemsBody = document.getElementById('cart-items');
    cartItemsBody.innerHTML = '';

    let grandTotal = 0;

    currentOrder.forEach((item, index) => {
        grandTotal += item.subtotal;

        const row = cartItemsBody.insertRow();
        
        row.insertCell().textContent = item.name.charAt(0).toUpperCase() + item.name.slice(1);
        
        const quantityCell = row.insertCell();
        quantityCell.innerHTML = `${item.quantity} <span class="edit-qty" onclick="editQuantity(${index})">✏️</span>`;
        
        row.insertCell().textContent = `₹${item.price.toFixed(2)}`;
        
        row.insertCell().textContent = `₹${item.subtotal.toFixed(2)}`;
    });

    document.getElementById('grand-total').textContent = grandTotal.toFixed(2);
}

function editQuantity(index) {
    const item = currentOrder[index];
    const newQty = prompt(`Enter new quantity for ${item.name}:`, item.quantity);

    if (newQty === null || isNaN(newQty) || newQty < 0) {
        return;
    }

    const newQuantity = parseInt(newQty);

    if (newQuantity === 0) {
        currentOrder.splice(index, 1);
    } else {
        item.quantity = newQuantity;
        item.subtotal = item.price * newQuantity;
    }

    renderCart();
}

function printBill() {
    if (currentOrder.length === 0) {
        alert("Please add items to the order first.");
        return;
    }
    
    window.print();
    
    alert(`Bill printed! Total Amount: ₹${document.getElementById('grand-total').textContent}.`);
}

function resetOrder() {
    currentOrder = [];
    renderCart();
    alert("New order started.");
}

window.onload = loadMenu;