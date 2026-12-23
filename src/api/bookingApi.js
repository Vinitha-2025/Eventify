export const submitBooking = async (bookingData) => {
    const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            action: "submitBooking",
            data: bookingData
        })
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Booking submission failed");
    }

    return result;
};

export const createPaymentOrder = async ({ recordId, submissionId, amount }) => {
    const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            action: "createPaymentOrder",
            data: { recordId, submissionId, amount }
        })
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Payment order creation failed");
    }

    return result;
};

// import { BuildFree } from "buildfree";

// const buildfree = new BuildFree({
//     apiKey: import.meta.env.VITE_BUILDFREE_API_KEY
// });

// export const submitBooking = async (bookingData) => {
//     const result = await buildfree.submitForm({
//         projectSlug: import.meta.env.VITE_BUILDFREE_PROJECT,
//         formSlug: "booking-form",
//         data: bookingData
//     });

//     console.log("Booking Submission Response:", result);

//     return result;
// };

// export const createPaymentOrder = async ({ recordId, submissionId, amount }) =>{
//     const result = await buildfree.createOrder({ recordId, submissionId, amount })

//     console.log("Payment Order Response:", result);

//     return result;
// }
