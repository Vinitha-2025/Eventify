export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            message: "Method not allowed"
        })
    }

    try {
        console.log("BuildFree server key:", process.env.BUILDFREE_API_KEY ? "Loaded" : "Missing")
        const apiKey=process.env.BUILDFREE_API_KEY
        if(!apiKey){
            return res.status(500).json({
                message:"Server configuration error."
            })
        }
        const response = await fetch(
            "https://api.buildfree.dev/api/v1/public/eventify/events",
            {
                headers: {
                    "x-api-key": apiKey,
                    "Accept": "application/json"
                }
            }
        )

        const result = await response.json()

        if (!response.ok) {
            return res.status(response.status).json(result)
        }

        return res.status(200).json(result)

    } catch (error) {
        console.error("Error fetching events:", error)
        return res.status(500).json({
            message: "Failed to fetch events. Please try again."
        })
    }
}