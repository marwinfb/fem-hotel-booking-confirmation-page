import BookingCardsSection from "./BookingCardsSection";
import BookingConfirmationSection from "./BookingConfirmationSection";
import BookingFeaturesSection from "./BookingFeaturesSection";

const Main = () => {
  return (
    <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="space-y-12">
        <BookingConfirmationSection />
        <BookingCardsSection />
        <BookingFeaturesSection />
      </div>
    </main>
  );
};

export default Main;
