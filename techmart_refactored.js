/**
 * HỆ THỐNG TÍNH TIỀN TECHMART (REFACTORED CODE)
 * Áp dụng nguyên lý Single Responsibility Principle (SRP)
 */

// ==========================================
// THÀNH PHẦN 1: CÁC HÀM ĐƠN TRÁCH NHIỆM (MODULES)
// ==========================================

/**
 * 1. Tính tổng tiền hàng gốc
 */
function calculateSubtotal(cart) {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

/**
 * 2. Tính toán số tiền giảm giá dựa trên hạng khách hàng
 */
function calculateDiscount(subtotal, customerType) {
    if (customerType === "VIP") {
        return subtotal * 0.20; // VIP giảm 20%
    } 
    if (customerType === "MEMBER") {
        return subtotal * 0.10; // Member giảm 10%
    }
    return 0;
}

/**
 * 3. Tính thuế VAT 
 * BÀI TOÁN VẬN HÀNH: Nếu Kế toán đòi đổi từ 10% xuống 8%, chú CHỈ CẦN sửa số 0.10 thành 0.08 ở đây!
 */
function calculateTax(amountAfterDiscount) {
    const VAT_RATE = 0.10; // Thuế suất 10%
    return amountAfterDiscount * VAT_RATE;
}

/**
 * 4. In hóa đơn ra màn hình (Side Effect / Output)
 */
function printReceipt(subtotal, discount, tax, finalTotal) {
    console.log("--- HÓA ĐƠN TECHMART ---");
    console.log(`Tạm tính:       ${subtotal.toLocaleString()} VNĐ`);
    console.log(`Giảm giá:      -${discount.toLocaleString()} VNĐ`);
    console.log(`Thuế VAT:      +${tax.toLocaleString()} VNĐ`);
    console.log("------------------------");
    console.log(`TỔNG THANH TOÁN: ${finalTotal.toLocaleString()} VNĐ`);
    console.log("------------------------\n");
}

// ==========================================
// THÀNH PHẦN 2: HÀM ĐIỀU PHỐI CHÍNH (ORCHESTRATOR)
// ==========================================
function processOrder(cart, customerType) {
    // Luồng dữ liệu chạy tuần tự qua các hàm chuyên biệt
    const subtotal = calculateSubtotal(cart);
    const discount = calculateDiscount(subtotal, customerType);
    
    const amountAfterDiscount = subtotal - discount;
    const tax = calculateTax(amountAfterDiscount);
    const finalTotal = amountAfterDiscount + tax;

    // Gọi hàm in hóa đơn
    printReceipt(subtotal, discount, tax, finalTotal);

    return finalTotal;
}

// ==========================================
// THÀNH PHẦN 3: KIỂM THỬ HỆ THỐNG (TEST CASES)
// ==========================================

const myCart = [
    { item: "Laptop", price: 15000000, quantity: 1 },
    { item: "Chuột", price: 300000, quantity: 2 }
];

console.log("=== KIỂM THỬ KHÁCH HÀNG VIP ===");
processOrder(myCart, "VIP");

console.log("=== KIỂM THỬ KHÁCH HÀNG THƯỜNG (NORMAL) ===");
processOrder(myCart, "NORMAL");