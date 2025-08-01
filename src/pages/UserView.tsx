import React, { useEffect, useState } from 'react';
import { getCards, getSiteContent, getMetadata } from '../services/firestore';
import { type Card, type SiteContent, type Metadata } from '../types';
import GroupSection from '../components/GroupSection';
import MemberSection from '../components/MemberSection';

// --- Define the props that UserView now accepts ---
interface UserViewProps {
  basket: Card[];
  setBasket: React.Dispatch<React.SetStateAction<Card[]>>;
}

const UserView: React.FC<UserViewProps> = ({ basket, setBasket }) => {
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [metadata, setMetadata] = useState<Metadata | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const [contentData, metadataData, cardsData] = await Promise.all([
          getSiteContent(),
          getMetadata(),
          getCards(),
        ]);
        
        setSiteContent(contentData as SiteContent);
        setMetadata(metadataData as Metadata);
        setCards(cardsData as Card[]);

      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load gallery data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const getCardsForMember = (groupName: string, memberName: string): Card[] => {
    return cards.filter(card => card.group === groupName && card.member === memberName);
  };

  if (loading) {
    return <div className="text-center text-xl mt-10">Loading Gallery...</div>;
  }

  if (error) {
    return <div className="text-center text-xl mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4">
      <header className="text-center py-16 min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-5xl font-bold font-serif mb-4">
          {siteContent?.title || 'K-Pop Gallery'}
        </h1>
        <p className="text-xl text-gray-300">
          {siteContent?.subtitle || 'Your ultimate photocard collection.'}
        </p>
      </header>
      
      <main>
        {metadata?.groupOrder?.map(groupName => {
          const membersWithCards = metadata.memberOrder?.[groupName]?.filter(
            memberName => getCardsForMember(groupName, memberName).length > 0
          );

          if (!membersWithCards || membersWithCards.length === 0) {
            return null;
          }
          
          return (
            <GroupSection key={groupName} groupName={groupName}>
              {membersWithCards.map(memberName => (
                <MemberSection
                  key={`${groupName}-${memberName}`}
                  groupName={groupName}
                  memberName={memberName}
                  cards={getCardsForMember(groupName, memberName)}
                  // Pass the props down one more level
                  basket={basket}
                  setBasket={setBasket}
                />
              ))}
            </GroupSection>
          );
        })}
      </main>
    </div>
  );
};

export default UserView;