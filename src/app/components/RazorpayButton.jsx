'use client';
import { loadRazorpayScript } from "../utils/razorpay";

export default function RazorpayButton({ amount, userId, name, email, phone }) {
  const handlePayment = async () => {
    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    
    if (!razorpayKey) {
      alert("❌ Razorpay configuration error: Key not found");
      console.error("Razorpay key is missing from configuration");
      return;
    }

    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("❌ Razorpay SDK failed to load");
      return;
    }

    try {
      // Create order with user details
      const orderRes = await fetch(`${apiUrl}/api/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          amount, 
          userId,
          name,
          email,
          phone
        }),
      });
     
      if (!orderRes.ok) {
        const errorData = await orderRes.json();
        throw new Error(errorData.error?.description || 'Failed to create order');
      }
      
      const { order } = await orderRes.json();
     
      if (!order || !order.amount) {
        throw new Error('Invalid order response from server');
      }

      console.log('Order created successfully:', order);
      
      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: "INR",
        name: process.env.NEXT_PUBLIC_APP_NAME || "Wallet Recharge",
        description: "Wallet top-up",
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyRes = await fetch(`${apiUrl}/api/payments/verify-payment`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId,
                name,
                email,
                phone,
                amount,
              }),
            });
            
            const result = await verifyRes.json();
            if (result.success) {
              alert("🎉 Payment Successful!");
              window.location.reload();
            } else {
              alert("❌ Payment Verification Failed: " + (result.message || 'Unknown error'));
            }
          } catch (verifyError) {
            console.error("Payment verification error:", verifyError);
            alert("❌ Payment verification failed");
          }
        },
        modal: {
          ondismiss: function() {
            console.log("Payment modal closed by user");
          }
        },
        prefill: {
          name: name,
          email: email,
          contact: phone,
        },
        theme: { 
          color: "#0d9488" 
        },
      };

      const razor = new window.Razorpay(options);
      razor.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        alert(`❌ Payment Failed: ${response.error.description}`);
      });
      
      razor.open();
      
    } catch (err) {
      console.error("Payment error:", err);
      alert(`❌ Something went wrong: ${err.message}`);
    }
  };

  return (
    <div className="space-y-2">
      <button
        onClick={handlePayment}
        className="w-full px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
      >
        Pay ₹{amount}
      </button>
      
      {/* Debug info (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-xs text-gray-500">
          <p>Key: {process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? '✅ Present' : '❌ Missing'}</p>
          <p>API: {process.env.NEXT_PUBLIC_API_URL}</p>
        </div>
      )}
    </div>
  );
}
