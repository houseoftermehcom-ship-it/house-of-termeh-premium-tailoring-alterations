import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Phone, Mail, MapPin, Clock, Zap } from 'lucide-react';
import { toast } from 'sonner';
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  garmentType: z.string().min(1, "Garment type required"),
  eventDate: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
  isRush: z.boolean(),
  neededByDate: z.string().optional()
}).refine((data) => {
  if (data.isRush && (!data.neededByDate || data.neededByDate.trim() === "")) {
    return false;
  }
  return true;
}, {
  message: "Needed By Date is required for rush orders",
  path: ["neededByDate"]
});
type ContactFormValues = z.infer<typeof contactSchema>;
export function ContactPage() {
  const [isRush, setIsRush] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      isRush: false,
      name: "",
      email: "",
      phone: "",
      garmentType: "",
      message: "",
      eventDate: "",
      neededByDate: ""
    }
  });
  const onSubmit = async (data: ContactFormValues) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Form data:", data);
      toast.success("Inquiry Sent Successfully", {
        description: "Our master tailor will contact you shortly to confirm your fitting."
      });
      reset();
      setIsRush(false);
    } catch (err) {
      toast.error("Failed to send message");
    }
  };
  return (
    <>
      <SEO
        title="Contact Us | Book Appointment"
        description="Schedule your fitting at House of Termeh in Germantown, MD. Luxury tailoring and professional alterations for bridal, suits, and more. Rush services available."
      />
      <section className="py-20 bg-termeh-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div>
                <h1 className="text-5xl md:text-6xl mb-6">Let's Find Your <span className="text-termeh-gold italic">Perfect Fit</span></h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Ready to transform your wardrobe? Visit our Germantown studio for a professional fitting. We recommend booking at least 2 weeks in advance for standard alterations and 2-3 months for bridal.
                </p>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white border border-termeh-gold/20">
                    <MapPin className="w-5 h-5 text-termeh-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1 text-termeh-black">Our Studio</h4>
                    <p className="text-muted-foreground">13011 Rosebay Dr, Germantown, MD 20874</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white border border-termeh-gold/20">
                    <Phone className="w-5 h-5 text-termeh-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1 text-termeh-black">Call Us</h4>
                    <p className="text-muted-foreground text-lg">(240) 555-0123</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white border border-termeh-gold/20">
                    <Clock className="w-5 h-5 text-termeh-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1 text-termeh-black">Business Hours</h4>
                    <p className="text-muted-foreground">Mon–Fri: 10am – 7pm</p>
                    <p className="text-muted-foreground">Sat: 10am – 5pm | Sun: Closed</p>
                  </div>
                </div>
              </div>
              <div className="aspect-video w-full bg-gray-200 border-2 border-white shadow-lg overflow-hidden grayscale hover:grayscale-0 transition-all">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.348637775537!2d-77.2764!3d39.1824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b62dc5185f478b%3A0xc3f5898869c9b4e5!2s13011%20Rosebay%20Dr%2C%20Germantown%2C%20MD%2020874!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="House of Termeh Location"
                />
              </div>
            </div>
            <div
              className={cn(
                "bg-white p-8 md:p-12 shadow-2xl transition-all duration-500 relative overflow-hidden",
                isRush ? "ring-4 ring-termeh-gold shadow-[0_0_50px_-12px_rgba(212,175,55,0.4)]" : "border border-gray-100"
              )}
            >
              {isRush && (
                <div className="absolute top-0 left-0 w-full bg-termeh-gold text-white text-[10px] font-bold uppercase tracking-[0.2em] py-1 text-center flex items-center justify-center gap-2 z-10">
                  <Zap className="w-3 h-3 fill-current" /> Rush Order Priority Mode <Zap className="w-3 h-3 fill-current" />
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <div className="flex items-center space-x-2 mb-8 p-4 bg-termeh-cream border border-termeh-gold/10">
                  <Switch
                    id="rush-mode"
                    checked={isRush}
                    onCheckedChange={(val) => {
                      setIsRush(val);
                      setValue('isRush', val);
                    }}
                  />
                  <Label htmlFor="rush-mode" className="font-bold flex items-center gap-2 cursor-pointer text-termeh-black">
                    <Zap className={cn("w-4 h-4", isRush ? "text-termeh-gold fill-current" : "text-muted-foreground")} />
                    Emergency / Rush Alterations
                  </Label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-termeh-black">Full Name</Label>
                    <Input id="name" {...register('name')} placeholder="Jane Doe" className="rounded-none bg-termeh-cream/50" />
                    {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-termeh-black">Phone Number</Label>
                    <Input id="phone" {...register('phone')} placeholder="(240) 555-0000" className="rounded-none bg-termeh-cream/50" />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-termeh-black">Email Address</Label>
                  <Input id="email" {...register('email')} placeholder="jane@example.com" className="rounded-none bg-termeh-cream/50" />
                  {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="garmentType" className="text-termeh-black">Garment Type</Label>
                    <Input id="garmentType" {...register('garmentType')} placeholder="e.g. Wedding Dress, Suit" className="rounded-none bg-termeh-cream/50" />
                    {errors.garmentType && <p className="text-xs text-red-500">{errors.garmentType.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDate" className="text-termeh-black">{isRush ? "Needed By Date" : "Event Date"}</Label>
                    <Input
                      type="date"
                      id="eventDate"
                      {...register(isRush ? 'neededByDate' : 'eventDate')}
                      className={cn(
                        "rounded-none",
                        isRush ? "bg-termeh-gold/5 border-termeh-gold" : "bg-termeh-cream/50"
                      )}
                    />
                    {isRush && errors.neededByDate && <p className="text-xs text-red-500">{errors.neededByDate.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-termeh-black">How can we help?</Label>
                  <Textarea
                    id="message"
                    {...register('message')}
                    placeholder="Please describe the alterations needed..."
                    className="min-h-[120px] rounded-none bg-termeh-cream/50"
                  />
                  {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "w-full rounded-none h-14 font-bold uppercase tracking-widest transition-all",
                    isRush ? "bg-termeh-gold hover:bg-termeh-black text-white" : "bg-termeh-black hover:bg-termeh-gold text-white"
                  )}
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </Button>
                <p className="text-[10px] text-center text-muted-foreground uppercase tracking-wider">
                  Discreet & Professional service guaranteed.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}