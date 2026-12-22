// Shows every entry of your "products" collection.
import { BuildFree } from "buildfree";

const buildfree = new BuildFree({ apiKey: process.env.VITE_BUILDFREE_API_KEY });
const projectSlug = process.env.VITE_BUILDFREE_PROJECT;

const result = await buildfree.getRecords({
  projectSlug,
  collectionSlug: "events", // CHANGE ME if your collection has another name
});

console.log(`Found ${result.data.length} products:\n`);

for (const item of result.data) {
  console.log(`• ${item.data.name} — ₹${item.data.price}`);
  console.log(`  recordId: ${item.recordId}`);
  console.log(`  photo:    ${item.media?.[0]?.url ?? "(no photo)"}`);
}
