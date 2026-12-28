const requestBookingAPI = async (payload) => {
    const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        console.error("Booking API failed:", response.status, result);
        throw new Error(
            result.message || `Request failed (${response.status})`
        );
    }

    return result;
};

export const submitBooking = async (bookingData) => {
    return requestBookingAPI({
        action: "submitBooking",
        data: bookingData
    });
};

export const createPaymentOrder = async ({
    recordId,
    submissionId,
    amount
}) => {
    if (!recordId || !submissionId || !amount) {
        throw new Error("Missing payment order details");
    }

    return requestBookingAPI({
        action: "createPaymentOrder",
        data: { recordId, submissionId, amount }
    });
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
