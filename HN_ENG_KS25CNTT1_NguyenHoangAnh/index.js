let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phu kien", inStock: true },
    { id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kien", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];
function searchProducts() {
    let search = products.findIndex(value => value.id === "P03");
    if (search !== -1) {
        console.log("Sản phẩm tìm thấy:\n", products[search]);
    } else {
        console.log("Không tìm thấy sản phẩm");
    }
}
searchProducts();

function checkProducts() {
    let check = products.every(value => value.price > 0);
    if (check) {
        console.log("Dữ liệu bảng giá hợp lệ");
    } else {
        console.log("Phát hiện sản phẩm chưa cập nhật giá");
    }
}
checkProducts();

function formatDisplay() {
    let stock = products.map(value => value.inStock ? "Còn hàng" : "Hết hàng")
    console.log("Danh mục sản phẩm:");
    let catalogDisplay = products.map(value => ({ name: value.name, price: value.price }));
    catalogDisplay.forEach((value, index) => {
        console.log(`${value.name} - Giá: $${value.price} | ${stock[index]}`);
    });
}
formatDisplay();