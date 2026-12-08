const API_URL = 'http://localhost:8081/api/products';
const token = localStorage.getItem('jwtToken');
const tableBody = document.getElementById('productTableBody');
const productForm = document.getElementById('productForm');
const productIdInput = document.getElementById('productId');
const productNameInput = document.getElementById('productName');
const productPriceInput = document.getElementById('productPrice');
const formTitle = document.getElementById('formTitle');
const submitButton = document.getElementById('submitButton');
const cancelEditButton = document.getElementById('cancelEditButton');
let editingId = null;

async function requestApi(url, options = {}) {
    const headers = new Headers(options.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const response = await fetch(url, { ...options, headers });
    if (response.status === 401) {
        localStorage.removeItem('jwtToken');
        window.location.replace('login.html');
        throw new Error('Sesi login tidak valid atau sudah berakhir.');
    }
    if (response.ok) {
        return response.status === 204 ? null : response.json();
    }

    let message = `Permintaan gagal (HTTP ${response.status}).`;
    try {
        const body = await response.json();
        if (typeof body.error === 'string') {
            message = body.error;
        } else {
            const validationMessages = Object.values(body)
                .filter(value => typeof value === 'string');
            if (validationMessages.length > 0) message = validationMessages.join(' ');
        }
    } catch {
        // Non-JSON errors retain their HTTP status message.
    }
    throw new Error(message);
}

async function loadProducts() {
    try {
        const products = await requestApi(API_URL);
        tableBody.replaceChildren();

        if (products.length === 0) {
            const row = tableBody.insertRow();
            const cell = row.insertCell();
            cell.colSpan = 4;
            cell.className = 'text-center text-muted';
            cell.textContent = 'Belum ada produk.';
            return;
        }

        products.forEach(product => {
            const row = tableBody.insertRow();
            row.insertCell().textContent = product.id;
            row.insertCell().textContent = product.name;
            row.insertCell().textContent = `Rp ${product.price.toLocaleString('id-ID')}`;

            const actionCell = row.insertCell();
            const editButton = document.createElement('button');
            editButton.type = 'button';
            editButton.className = 'btn btn-warning btn-sm me-2';
            editButton.textContent = 'Edit';
            editButton.addEventListener('click', () => startEdit(product));

            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'btn btn-danger btn-sm';
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => deleteProduct(product.id));

            actionCell.append(editButton, deleteButton);
        });
    } catch (error) {
        alert(`Gagal memuat produk: ${error.message}`);
    }
}

function startEdit(product) {
    editingId = product.id;
    productIdInput.value = product.id;
    productNameInput.value = product.name;
    productPriceInput.value = product.price;
    productIdInput.readOnly = true;
    formTitle.textContent = 'Edit Produk';
    submitButton.textContent = 'Simpan Perubahan';
    cancelEditButton.classList.remove('d-none');
    productNameInput.focus();
}

function resetForm() {
    editingId = null;
    productForm.reset();
    productIdInput.readOnly = false;
    formTitle.textContent = 'Tambah Produk';
    submitButton.textContent = 'Simpan Produk';
    cancelEditButton.classList.add('d-none');
}

async function deleteProduct(id) {
    if (!confirm(`Hapus produk ${id}?`)) {
        return;
    }

    try {
        await requestApi(`${API_URL}/${encodeURIComponent(id)}`, { method: 'DELETE' });
        await loadProducts();
    } catch (error) {
        alert(`Gagal menghapus produk: ${error.message}`);
    }
}

productForm.addEventListener('submit', async event => {
    event.preventDefault();

    const productData = {
        id: productIdInput.value.trim(),
        name: productNameInput.value.trim(),
        price: Number(productPriceInput.value)
    };

    const url = editingId
        ? `${API_URL}/${encodeURIComponent(editingId)}`
        : API_URL;

    try {
        const savedProduct = await requestApi(url, {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        resetForm();
        alert(`Produk ${savedProduct.name} berhasil disimpan.`);
        await loadProducts();
    } catch (error) {
        alert(`Gagal menyimpan produk: ${error.message}`);
    }
});

cancelEditButton.addEventListener('click', resetForm);
document.getElementById('refreshButton').addEventListener('click', loadProducts);
document.getElementById('logoutButton').addEventListener('click', () => {
    localStorage.removeItem('jwtToken');
    window.location.replace('login.html');
});

if (token) {
    loadProducts();
} else {
    window.location.replace('login.html');
}
