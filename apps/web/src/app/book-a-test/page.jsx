"use client";

import PageHeader from "../../components/layout/PageHeader";
import PageFooter from "../../components/home/PageFooter";
import Soma from "../../components/Soma";
import HeroBanner from "../../components/book-a-test/HeroBanner";
import WhyTestingMatters from "../../components/book-a-test/WhyTestingMatters";
import TestPanelList from "../../components/book-a-test/TestPanelList";
import HowItWorks from "../../components/book-a-test/HowItWorks";
import FaqSection from "../../components/book-a-test/FaqSection";
import DownloadGuide from "../../components/book-a-test/DownloadGuide";
import BookingFormModal from "../../components/book-a-test/BookingFormModal";

import { useBookTest } from "../../hooks/useBookTest";
import { testPanels, faqs } from "../../data/book-a-test";

export default function BookATestPage() {
  const {
    showBookingForm,
    openBookingForm,
    closeBookingForm,
    selectedPanel,
    bookingForm,
    handleBookingChange,
    handleBookingSubmit,
    isProcessingPayment,
  } = useBookTest();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50">
      <Soma />
      <PageHeader />

      <main>
        <HeroBanner onBookTestClick={() => openBookingForm()} />
        <WhyTestingMatters />
        <TestPanelList testPanels={testPanels} onBookTest={openBookingForm} />
        <HowItWorks />
        <FaqSection faqs={faqs} />
        <DownloadGuide />
      </main>

      <BookingFormModal
        show={showBookingForm}
        onClose={closeBookingForm}
        selectedPanel={selectedPanel}
        bookingForm={bookingForm}
        handleBookingChange={handleBookingChange}
        handleBookingSubmit={handleBookingSubmit}
        isProcessingPayment={isProcessingPayment}
      />

      <PageFooter />
    </div>
  );
}
