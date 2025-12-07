function payment(amount, method) {
    if (amount <= 0) {
        throw new Error("Invalid payment amount");
    }
    if (!["credit_card", "paypal", "bank_transfer"].includes(method)) {
        throw new Error("Unsupported payment method");
    }
}