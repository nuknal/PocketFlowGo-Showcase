import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="container mx-auto py-8 md:py-12 lg:py-24 px-4">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
          Contact Us
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Have questions? We'd love to hear from you.
        </p>
      </div>
      <div className="mx-auto max-w-[600px] mt-8">
        <form className="grid gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Name" />
                <Input type="email" placeholder="Email" />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="Message" className="min-h-[150px]" />
            <Button size="lg" className="w-full">Send Message</Button>
        </form>
      </div>
    </section>
  );
}
