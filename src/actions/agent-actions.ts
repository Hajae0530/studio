
'use server';

import { generateRealisticJobListing } from "@/ai/flows/generate-realistic-job-listing";
import { jobListingService } from "@/services/job-listing-service";

export async function runAgentAction() {
  try {
    // 1. Generate dummy data using AI Flow
    const listings = await generateRealisticJobListing({ count: 5 });

    // 2. Store each listing in Firestore
    // Note: In a real app, we'd handle batch writes, but for this prototype individual saves are fine.
    const savePromises = listings.map(listing => 
      jobListingService.saveJobListing({
        title: listing.title,
        location: listing.location,
        link: listing.link
      })
    );

    await Promise.all(savePromises);

    return { success: true };
  } catch (error) {
    console.error("Agent Run Error:", error);
    return { success: false, error: "Failed to simulate agent run." };
  }
}
