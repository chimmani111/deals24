
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { BigFooter } from './BigFooter';

const StayUpdated = () => {
  return (
    <section className="relative py-16 overflow-hidden dark:bg-[#0a0a0a]">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="rounded-3xl p-12 shadow-lg">
          <h2 className="text-2xl font-semibold text-gradient mb-4">Stay Updated</h2>
          <p className="text-apple-gray mb-8">
            Join our WhatsApp channel to get instant notifications about the best deals.
          </p>
          <Button
            variant="default"
            size="lg"
            className="bg-gradient-to-r from-apple-darkGray to-black text-white rounded-full shadow-lg shadow-apple-darkGray/20 hover:shadow-xl hover:shadow-apple-darkGray/30 transition-all duration-300"
            asChild
          >
            <a href={import.meta.env.VITE_WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" className="text-[#25D366]" />
              Join WhatsApp Channel
            </a>
          </Button>
        </div>
      </div>
      <BigFooter/>
    </section>
  );
};

export default StayUpdated;
