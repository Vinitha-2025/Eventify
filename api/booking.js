import { BuildFree } from "buildfree";

const buildfree = new BuildFree({
    apiKey: process.env.BUILDFREE_API_KEY
});

export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            message: "Method not allowed"
        });
    }

    try {
        if (!process.env.BUILDFREE_API_KEY) {
            throw new Error("BuildFree API key is missing");
        }

        const { action, data } = req.body || {};

        if (!data || typeof data !== "object") {
            return res.status(400).json({
                message: "Invalid request data"
            });
        }

        if (action === "submitBooking") {

            const result = await buildfree.submitForm({
                projectSlug: "eventify",
                formSlug: "booking-form",
                data
            });

            return res.status(200).json(result);
        }

        if (action === "createPaymentOrder") {

            const { recordId, submissionId, amount } = data;

            if (!recordId || !submissionId || !amount) {
                return res.status(400).json({
                    message: "Missing payment order details"
                });
            }

            const result = await buildfree.createOrder({
                recordId,
                submissionId,
                amount
            });

            return res.status(200).json(result);
        }

        return res.status(400).json({
            message: "Invalid action"
        });

    } catch (error) {

        console.error("Booking API Error:", {
            message: error.message,
            response: error.response?.data,
            stack: error.stack
        });

        return res.status(500).json({
            message: error.message || "Booking request failed"
        });
    }
}

// import { BuildFree } from "buildfree";

// const buildfree = new BuildFree({
//     apiKey: process.env.BUILDFREE_API_KEY
// });

// export default async function handler(req, res) {
//     if (req.method !== "POST") {
//         return res.status(405).json({ message: "Method not allowed" });
//     }

//     try {
//         const { action, data } = req.body;

//         if (action === "submitBooking") {
//             const result = await buildfree.submitForm({
//                 projectSlug: "eventify",
//                 formSlug: "booking-form",
//                 data
//             });

//             return res.status(200).json(result);
//         }

//         if (action === "createPaymentOrder") {
//             const result = await buildfree.createOrder(data);

//             return res.status(200).json(result);
//         }

//         return res.status(400).json({
//             message: "Invalid action"
//         });

//     } catch (error) {
//         console.error("Booking API Error:", error);

//         return res.status(500).json({
//             message: error.message || "Booking request failed",
//             details: error.response?.data || error.stack
//         });
//     }
// }