export default async function handler(req, res) {
    try {
        console.log(
    "BuildFree server key:",
    process.env.BUILDFREE_API_KEY ? "Loaded" : "Missing"
)
        const response = await fetch(
            "https://api.buildfree.dev/api/v1/public/eventify/events",
            {
                headers: {
                    "x-api-key": process.env.BUILDFREE_API_KEY,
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
        return res.status(500).json({
            message: "Failed to fetch events"
        })
    }
}