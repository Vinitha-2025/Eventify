
const CACHE_KEY = "eventify_events_cache"

let eventsRequest = null

export const getEvents = async ({ forceRefresh = false } = {}) => {
    if (forceRefresh) {
        eventsRequest = null
    } else {
        try {
            const cached = sessionStorage.getItem(CACHE_KEY)

            if (cached) {
                const parsed = JSON.parse(cached)

                if (Array.isArray(parsed)) {
                    return parsed
                }
            }
        } catch (error) {
            console.warn("Unable to read events cache:", error)
        }

        if (eventsRequest) {
            return eventsRequest
        }
    }

    eventsRequest = (async () => {
        const response = await fetch("/api/events", {
            cache: forceRefresh ? "no-store" : "default"
        })

        if (!response.ok) {
            throw new Error(`Failed to fetch events: ${response.status}`)
        }

        const result = await response.json()
        const events = result.data

        if (!Array.isArray(events)) {
            throw new Error("Invalid events response from server.")
        }

        try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(events))
        } catch (error) {
            console.warn("Unable to cache events:", error)
        }

        return events
    })()

    try {
        return await eventsRequest
    } finally {
        eventsRequest = null
    }
}

// const CACHE_KEY = "eventify_events_cache"

// let eventsRequest = null

// export const getEvents = async ({ forceRefresh = false } = {}) => {
//     // Reuse cached events unless this is a retry
//     if (!forceRefresh) {
//         try {
//             const cached = sessionStorage.getItem(CACHE_KEY)

//             if (cached) {
//                 const parsed = JSON.parse(cached)

//                 if (Array.isArray(parsed)) {
//                     return parsed
//                 }
//             }
//         } catch (error) {
//             console.warn("Unable to read events cache:", error)
//         }
//     }

//     // Reuse an existing request to prevent duplicate API calls
//     if (eventsRequest) {
//         return eventsRequest
//     }

//     eventsRequest = (async () => {
//         const response = await fetch("/api/events")

//         if (!response.ok) {
//             throw new Error(`Failed to fetch events: ${response.status}`)
//         }

//         const result = await response.json()
//         const events = result.data

//         if (!Array.isArray(events)) {
//             throw new Error("Invalid events response from server.")
//         }

//         try {
//             sessionStorage.setItem(CACHE_KEY, JSON.stringify(events))
//         } catch (error) {
//             console.warn("Unable to cache events:", error)
//         }

//         return events
//     })()

//     try {
//         return await eventsRequest
//     } finally {
//         eventsRequest = null
//     }
// }

