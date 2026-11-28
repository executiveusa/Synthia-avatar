import Image from "next/image";
import bg from "../../../public/background/contact-background.png";
import Form from "@/components/contact/Form";

export const metadata = {
  title: "Contact",
};

export default function Contact() {
  return (
    <>
      <Image
        src={bg}
        alt="Next.js Portfolio website's contact page background image"
        priority
        sizes="100vw"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
      />

      <article className="relative w-full h-screen flex flex-col items-center justify-center py-8 sm:py-0 space-y-8 px-4">
        <div className="flex flex-col items-center justify-center space-y-6 w-full sm:w-3/4">
          <h1 className="text-accent font-semibold text-center text-5xl capitalize">
            summon the wizard
          </h1>
          <p className="text-center font-light text-lg xs:text-base">
            Step into the circle of enchantment and weave your words into the
            fabric of the cosmos. Whether you seek to conjure collaborations,
            unlock mysteries, or simply share tales of adventure, your messages
            are treasured scrolls within this realm. Use the form below or reach
            Ivette directly on WhatsApp.
          </p>
          <a
            href="https://wa.me/525522570160?text=Hola%20Ivette%2C%20te%20escribo%20desde%20tu%20portal%20en%20KUPURI%20Media."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-accent/40 bg-background/80 px-6 py-3 text-sm font-medium text-accent shadow-lg backdrop-blur-sm transition hover:border-accent hover:bg-accent hover:text-background"
          >
            WhatsApp Directo · +52 55 2257 0160 →
          </a>
        </div>
        <Form />
      </article>
    </>
  );
}
