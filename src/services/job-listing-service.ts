
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  Timestamp,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface JobListing {
  id?: string;
  title: string;
  location: string;
  link: string;
  createdAt: any;
}

export const jobListingService = {
  async saveJobListing(listing: Omit<JobListing, 'id' | 'createdAt'>) {
    const colRef = collection(db, "jobListings");
    return await addDoc(colRef, {
      ...listing,
      createdAt: serverTimestamp()
    });
  },

  async getAllJobListings(): Promise<JobListing[]> {
    const colRef = collection(db, "jobListings");
    const q = query(colRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as JobListing[];
  }
};
