import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Download, Linkedin, Mail, MessageCircle } from "lucide-react";
import { BOOK_CALL, CV, EMAIL, LINKEDIN, MAILTO, WHATSAPP } from "@/lib/site";
import { Button } from "@/components/ui/button";

const Contact = ({ backLink = false }: { backLink?: boolean }) => (
  <section id="contact" className="section contact-band scroll-mt-16">
    <div className="wrap">
      <div>
        <p className="label text-primary mb-6">Contact</p>
        <h2 className="type-section max-w-5xl mb-12">
          Have a complex product? <span className="text-primary-foreground/70">Let's make it clear.</span>
        </h2>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <Button asChild className="btn-accent h-auto"><a href={BOOK_CALL}>Schedule a Consultation<ArrowUpRight /></a></Button>
          <Button asChild variant="outline" className="btn-outline h-auto bg-transparent"><a href={MAILTO}><Mail />{EMAIL}</a></Button>
          <Button asChild variant="outline" className="btn-outline h-auto bg-transparent"><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin />LinkedIn</a></Button>
          <Button asChild variant="outline" className="btn-outline h-auto bg-transparent"><a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><MessageCircle />WhatsApp</a></Button>
          <Button asChild variant="outline" className="btn-outline h-auto bg-transparent"><a href={CV} download><Download />Download CV</a></Button>
          {backLink && <Button asChild variant="outline" className="btn-outline h-auto bg-transparent"><Link to="/#work"><ArrowLeft />Back to all work</Link></Button>}
        </div>
      </div>
    </div>
  </section>
);
export default Contact;
