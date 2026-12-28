export default async function handler(req, res) {
    if (req.method !== "GET") {
        return res.status(405).json({
            message: "Method not allowed"
        })
    }

    try {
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

        if (!response.ok) {
            console.error("BuildFree request failed:", response.status)
            return res.status(response.status >= 500 ? 502 : response.status).json({
                message:"Unable to fetch events. Please try again."
            })
        }

        const result = await response.json()

        const events = Array.isArray(result.data) ? result.data : []

        const filteredEvents = events.map(event => ({
            recordId: event.recordId,

            data: {
                name: event.data?.name,
                venue: event.data?.venue,
                date: event.data?.date,
                price: event.data?.price,
                category: event.data?.category,
                total_tickets: event.data?.total_tickets,
                available_tickets: event.data?.available_tickets,
                description: event.data?.description
            },

            media: (event.media || []).map(item => ({
                url: item.url
            }))
        }))

        return res.status(200).json({
            data: filteredEvents
        })

    } catch (error) {
        console.error("Error fetching events:", error.message)
        return res.status(500).json({
            message: "Failed to fetch events. Please try again."
        })
    }
}