import { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the team at Explore Tool Tech. Ask questions, submit reviews, or discuss sponsorships.",
};

export default function ContactPage() {
  return <ContactForm />;
}
