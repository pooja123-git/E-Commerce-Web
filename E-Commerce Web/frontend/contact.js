function addproduct() {
  const name = document.getElementById("itemName").value.trim();
  const price = document.getElementById("itemPrice").value;
  const imageFile = document.getElementById("itemImage").files[0];

  if (!name || !price || !imageFile) {
    alert("Please fill all fields.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const base64Image = reader.result;

    const product = {
      name: name,
      price: parseFloat(price),
      image: base64Image,
    };

    // Get existing products or initialize
    let products = JSON.parse(localStorage.getItem("products")) || [];

    // Add new product
    products.push(product);

    // Save back to localStorage
    localStorage.setItem("products", JSON.stringify(products));
    document.getElementById("itemForm").reset();
  };

  reader.readAsDataURL(imageFile);
}
