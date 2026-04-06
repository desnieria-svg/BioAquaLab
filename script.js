// --- DATA PRODUK ---
let products = [
    { id: 1, name: "Aqua Galon 19L", price: 20000, img: "produk2.jpg", category: "Galon" },
    { id: 2, name: "Le MineraL Botol 1500ml", price: 5000, img: "produk1.jpg", category: "Botol" },
    { id: 3, name: "Vit Botol 1500ml", price: 8000, img: "VIT-BOTOL-1500.jpg", category: "Botol" },
    { id: 4, name: "Cristalyn Galon 19L", price: 18000, img: "CRYSTALIN-GALON.jpg", category: "Galon" },
    { id: 5, name: "Cristalyn Botol 1500ml", price: 5000, img: "CRISTALYN-1500.jpg", category: "Botol" },
    { id: 6, name: "Pristine Botol 1500ml", price: 6000, img: "PRISTEN1500.jpg", category: "Botol" },
    { id: 7, name: "Pristine Galon 19L", price: 22000, img: "PRISTINE GALON.jpg", category: "Galon" },
    { id: 8, name: "Vit Galon 19L", price: 21000, img: "VIT-GALON.jpg", category: "Galon" }
];

// --- DATA RIWAYAT ---
let orderHistory = [
    { id: "TRX-101", product: "Aqua Galon 19L", name: "Budi Santoso", phone: "08123344xxx", total: 20000, status: "Selesai" },
    { id: "TRX-102", product: "Le MineraL Botol 1500ml", name: "Siti Aminah", phone: "08567788xxx", total: 5000, status: "Selesai" },
    { id: "TRX-103", product: "Cristalyn Galon 19L", name: "Andi Wijaya", phone: "08129900xxx", total: 18000, status: "Selesai" },
    { id: "TRX-104", product: "Cristalyn Botol 1500ml", name: "Rina Kartika", phone: "08771122xxx", total: 5000, status: "Selesai" },
    { id: "TRX-105", product: "Vit Botol 1500ml", name: "Eko Prasetyo", phone: "08134455xxx", total: 8000, status: "Selesai" }
];

function renderProducts(data = products) {
    const container = document.getElementById('productContainer');
    if(!container) return;
    container.innerHTML = data.map(p => `
        <div class="p-card animate__animated animate__fadeInUp">
            <div class="p-img"><img src="${p.img}"></div>
            <div class="p-info">
                <h3 style="font-size:1rem;">${p.name}</h3>
                <div style="color:var(--primary); font-weight:800;">Rp ${p.price.toLocaleString('id-ID')}</div>
            </div>
            <button class="btn-buy-icon" onclick="openOrderModal(${p.id})">
                <i class="fas fa-cart-plus"></i>
            </button>
        </div>
    `).join('');
}

function updateUI() {
    const tbody = document.getElementById('orderHistoryBody');
    if(!tbody) return;
    tbody.innerHTML = orderHistory.map(o => {
        const badgeClass = o.status === "Selesai" ? "bg-selesai" : "bg-baru";
        return `
        <tr>
            <td style="color:var(--primary); font-weight:800;">#${o.id}</td>
            <td><b>${o.product}</b></td>
            <td>${o.name}</td>
            <td>${o.phone}</td>
            <td><b>Rp ${o.total.toLocaleString('id-ID')}</b></td>
            <td><span class="status-badge ${badgeClass}">${o.status}</span></td>
        </tr>
        `;
    }).join('');

    const statOrders = document.getElementById('stat-orders');
    if(statOrders) statOrders.innerText = orderHistory.length;
}

function openOrderModal(id) {
    const p = products.find(i => i.id === id);
    document.getElementById('itemName').value = p.name;
    document.getElementById('itemPrice').value = p.price;
    document.getElementById('orderPreview').innerHTML = `Produk: <b>${p.name}</b>`;
    document.getElementById('orderModal').style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

window.onload = () => {
    renderProducts();
    updateUI();
};