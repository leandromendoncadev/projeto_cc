import { ContactForm } from "@/components/contact/contact-form";
import { ContactInfo } from "@/components/contact/contact-info";

export function Contact() {
  return (
    <section id="contato" className="bg-secondary py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Vamos cuidar do seu pet?
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
