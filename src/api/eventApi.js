export const getEvents = async () => {
    const response = await fetch("/api/events")

    if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.status}`)
    }

    const result = await response.json()

    return result.data
}

// export const getEvents = async () => {
//     console.log(
//     "BuildFree API Key:",
//     import.meta.env.VITE_BUILDFREE_API_KEY ? "Loaded" : "Missing"
// )
//     const response = await fetch(
//         "https://api.buildfree.dev/api/v1/public/eventify/events",
//         {
//             headers: {
//                 "x-api-key": import.meta.env.VITE_BUILDFREE_API_KEY,
//                 "Accept": "application/json"
//             }
//         }
//     )

//     if (!response.ok) {
//         throw new Error(`Failed to fetch events: ${response.status}`)
//     }

//     const result = await response.json()

//     return result.data
// }