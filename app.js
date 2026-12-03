// Endereço do back end: troque localhost pelo IP público da EC2 do back
const API_URL = 'http://18.231.195.189:3000';

const productList = document.querySelector('#products');
const addProductForm = document.querySelector('#add-product-form');
const updateProductForm = document.querySelector('#update-product-form');
const updateProductId = document.querySelector('#update-id');
const updateProductName = document.querySelector('#update-name');
const updateProductDescription = document.querySelector('#update-description');
const updateProductPrice = document.querySelector('#update-price');
const searchProductForm = document.querySelector('#search-product-form');
const searchResult = document.querySelector('#search-result');

// Function to fetch all products from the server
async function fetchProducts() {
  const response = await fetch(API_URL + '/products');
  const products = await response.json();

  // Clear product list
  productList.innerHTML = '';

  // Add each product to the list
  products.forEach(product => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${product.name}</strong> - $${product.price}<br><small>${product.description || ''}</small><br>`;

    // Add delete button for each product
    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = 'Delete';
    deleteButton.addEventListener('click', async () => {
      await deleteProduct(product.id);
      await fetchProducts();
    });
    li.appendChild(deleteButton);

    // Add update button for each product
    const updateButton = document.createElement('button');
    updateButton.innerHTML = 'Update';
    updateButton.addEventListener('click', () => {
      updateProductId.value = product.id;
      updateProductName.value = product.name;
      updateProductDescription.value = product.description || '';
      updateProductPrice.value = product.price;
    });
    li.appendChild(updateButton);

    productList.appendChild(li);
  });
}


// Event listener for Add Product form submit button
addProductForm.addEventListener('submit', async event => {
  event.preventDefault();
  const name = addProductForm.elements['name'].value;
  const description = addProductForm.elements['description'].value;
  const price = addProductForm.elements['price'].value;
  await addProduct(name, description, price);
  addProductForm.reset();
  await fetchProducts();
});

// Event listener for Update Product form submit button
updateProductForm.addEventListener('submit', async event => {
  event.preventDefault();
  const id = updateProductId.value;
  const name = updateProductName.value;
  const description = updateProductDescription.value;
  const price = updateProductPrice.value;
  await updateProduct(id, name, description, price);
  updateProductForm.reset();
  await fetchProducts();
});

// Event listener for Search Product form submit button
searchProductForm.addEventListener('submit', async event => {
  event.preventDefault();
  const id = searchProductForm.elements['search-id'].value;
  const products = await searchProduct(id);
  if (products.length > 0) {
    const product = products[0];
    searchResult.innerHTML = `ID: ${product.id}<br>Name: ${product.name}<br>Description: ${product.description || ''}<br>Price: $${product.price}`;
  } else {
    searchResult.innerHTML = 'Product not found';
  }
});

// Function to add a new product
async function addProduct(name, description, price) {
  const response = await fetch(API_URL + '/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, description, price })
  });
  return response.text();
}

// Function to update a product
async function updateProduct(id, name, description, price) {
  const response = await fetch(API_URL + '/products/' + id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, description, price })
  });
  return response.text();
}

// Function to search a product by id
async function searchProduct(id) {
  const response = await fetch(API_URL + '/products/' + id);
  return response.json();
}

// Function to delete a new product
async function deleteProduct(id) {
  const response = await fetch(API_URL + '/products/' + id, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    },
    //body: JSON.stringify({id})
  });
  return response.text();
}

// Fetch all products on page load
fetchProducts();
