import {
  ArrowUpRight,
  
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";

const Contact = () => {
  const whatsappLink = "https://wa.me/91XXXXXXXXXX";
  const phoneNumber = "+91 XXXXXXXXXX";

  return (
    <section id="contact" className="bg-[#F0F0E7] px-5 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid overflow-hidden bg-[#10231E] md:grid-cols-2">
          {/* Left content */}
          <div className="flex flex-col justify-center px-7 py-12 md:px-12 md:py-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8B99D]">
              Let's connect
            </p>

            <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#F0F0E7] md:text-5xl">
              Looking for something special for your aquarium?
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#B7C3B5]">
              Have a question about our fish or aquarium products? Get in touch
              with us. We'd be happy to hear from you.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-3 bg-[#A8B99D] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#10231E] transition hover:bg-white"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Right contact details */}
          <div className="border-t border-white/10 bg-[#1A3028] px-7 py-12 md:border-l md:border-t-0 md:px-12 md:py-16">
            <h3 className="mb-8 text-xl font-semibold text-[#F0F0E7]">
              Contact Information
            </h3>

            <div className="space-y-8">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <MessageCircle className="mt-1 text-[#A8B99D]" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A8B99D]">
                    WhatsApp
                  </p>
                  <p className="mt-2 text-sm text-white transition group-hover:text-[#A8B99D]">
                    Chat with us
                  </p>
                </div>
                <ArrowUpRight className="ml-auto text-[#A8B99D]" size={17} />
              </a>

              <a
                href="https://www.instagram.com/midhula_farm_hut/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                
                <ArrowUpRight className="ml-auto text-[#A8B99D]" size={17} />
              </a>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 text-[#A8B99D]" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A8B99D]">
                    Phone
                  </p>
                  <p className="mt-2 text-sm text-white">{phoneNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 text-[#A8B99D]" size={20} />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A8B99D]">
                    Location
                  </p>
                  <p className="mt-2 text-sm text-white">
                    [Add business location]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
