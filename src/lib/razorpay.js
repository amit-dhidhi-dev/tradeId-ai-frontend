export const initializeRazorpay = () => {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            resolve(false);
        };
        document.body.appendChild(script);
    });
};

export const makePayment = async ({
    amount,
    email,
    name,
    description,
    onSuccess,
    onFailure
}) => {
    const res = await initializeRazorpay();

    if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        return;
    }

    // In a real app, you would fetch order_id from your backend /api/v1/payments/create-order
    // const orderData = await fetch('/api/v1/payments/order', { method: 'POST', body: JSON.stringify({ amount }) }).then(t => t.json());

    const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY || "rzp_test_mock_key",
        amount: amount * 100, // Amount in paise
        currency: "INR",
        name: "TradeIQ AI",
        description: description || "Premium Subscription",
        image: "/logo.png",
        handler: function (response) {
            // response.razorpay_payment_id
            // response.razorpay_order_id
            // response.razorpay_signature
            if (onSuccess) onSuccess(response);
        },
        prefill: {
            name: name,
            email: email,
        },
        notes: {
            address: "TradeIQ Corporate Office",
        },
        theme: {
            color: "#06B6D4",
        },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
};
