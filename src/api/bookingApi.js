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
