import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { type Card } from "../types"; // Changed this line

export const getCards = async (): Promise<Card[]> => {
  const cardsCol = collection(db, 'cards');
  const cardSnapshot = await getDocs(cardsCol);
  
  const cardList = cardSnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      displayId: data.displayId || '',
      group: data.group || '',
      member: data.member || '',
      album: data.album || '',
      version: data.description || '', // Mapping from description to version
      price: data.price || 0,
      image: data.imageUrl || '', // Correctly mapping imageUrl to image
      backImage: data.backImage || '', // Ensuring backImage is included
      status: data.status || 'available',
      ...data,
    } as Card;
  });

  return cardList;
};

export const getSiteContent = async () => {
  const docRef = doc(db, 'settings', 'siteContent');
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    console.log("Site Content document not found!");
    return null;
  }
};

export const getMetadata = async () => {
  const docRef = doc(db, 'settings', 'metadata');
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    console.log("Metadata document not found!");
    return null;
  }
};