
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({
    apiKey: import.meta.env.VITE_BUILDFREE_API_KEY
});

export const submitBooking = async (bookingData) => {
    const result = await buildfree.submitForm({
        projectSlug: import.meta.env.VITE_BUILDFREE_PROJECT,
        formSlug: "booking-form",
        data: bookingData
    });

    console.log("Booking Submission Response:", result);

    return result;
};

export const createPaymentOrder = async ({ recordId, submissionId, amount }) =>{
    const result = await buildfree.createOrder({ recordId, submissionId, amount })

    console.log("Payment Order Response:", result);

    return result;
}
