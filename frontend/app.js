const API_URL = 'http://localhost:8080/api/products';
const tableBody = document.getElementById('productTableBody');
const productForm = document.getElementById('productForm');
const productIdInput = document.getElementById('productId');
const productNameInput = document.getElementById('productName');
const productPriceInput = document.getElementById('productPrice');
const formTitle = document.getElementById('formTitle');
const submitButton = document.getElementById('submitButton');
const cancelEditButton = document.getElementById('cancelEditButton');
let editingId = null;

async function loadProducts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const products = await response.json();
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
        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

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
        const response = await fetch(url, {
            method: editingId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}. Periksa data yang dikirim.`);
        }

        const savedProduct = await response.json();
        resetForm();
        alert(`Produk ${savedProduct.name} berhasil disimpan.`);
        await loadProducts();
    } catch (error) {
        alert(`Gagal menyimpan produk: ${error.message}`);
    }
});

cancelEditButton.addEventListener('click', resetForm);
document.getElementById('refreshButton').addEventListener('click', loadProducts);
loadProducts();
