import { useState } from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaLocationArrow } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Check, Send, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  subject: z.string().min(2, { message: "Subject is required" }),
  message: z.string().min(10, { message: "Message should be at least 10 characters" })
});

type FormValues = z.infer<typeof formSchema>;

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  link: string;
  href: string;
}

const ContactCard = ({ icon, title, link, href }: ContactCardProps) => (
  <div className="bg-white bg-opacity-10 p-6 rounded-lg hover-lift transition-all duration-300 hover:bg-opacity-15 hover:shadow-lg">
    <div className="text-white mb-4 text-3xl flex justify-center icon-container">
      {icon}
    </div>
    <h3 className="font-semibold mb-2 text-center">{title}</h3>
    <a href={href} 
       target={href.startsWith('http') ? "_blank" : undefined}
       rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
       className="text-white hover:text-blue-200 transition duration-300 block text-center hover-bright">
      {link}
    </a>
  </div>
);

const Contact = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });
  
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Form submitted:", data);
      
      toast({
        title: t('contact.form.successTitle') || "Message sent successfully!",
        description: t('contact.form.successDescription') || "We'll get back to you as soon as possible.",
        variant: "default",
      });
      
      form.reset();
    } catch (error) {
      console.error("Form submission error:", error);
      
      toast({
        title: t('contact.form.errorTitle') || "Something went wrong",
        description: t('contact.form.errorDescription') || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const contactMethods = [
    {
      icon: <FaEnvelope />,
      title: t('contact.email'),
      link: "kontakt@tomaszgnat.com",
      href: "mailto:kontakt@tomaszgnat.com"
    },
    {
      icon: <FaPhone />,
      title: t('contact.phone'),
      link: "+48 535 330 323",
      href: "tel:+48535330323"
    },
    {
      icon: <FaLinkedin />,
      title: t('contact.linkedin'),
      link: "linkedin.com/in/tomaszgnat",
      href: "https://linkedin.com/in/tomaszgnat"
    }
  ];

  return (
    <section id="kontakt" className="section bg-blue-600 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">{t('contact.title')}</h2>
            <p className="text-lg md:text-xl mb-0 animate-fade-in max-w-3xl mx-auto" style={{ animationDelay: '100ms' }}>{t('contact.description')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <ContactCard
                key={index}
                icon={method.icon}
                title={method.title}
                link={method.link}
                href={method.href}
              />
            ))}
          </div>
          
          <div className="bg-white bg-opacity-10 rounded-xl p-6 md:p-8 backdrop-blur-sm shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('contact.formTitle') || "Send us a message"}</h3>
                <p className="mb-6 text-blue-100">{t('contact.formDescription') || "Feel free to reach out with any questions or project inquiries. We'll get back to you as soon as possible."}</p>
                
                <div className="hidden lg:block space-y-6">
                  <div className="flex items-center gap-4 group transition-all duration-300 hover:bg-white hover:bg-opacity-10 p-3 rounded-lg cursor-pointer">
                    <div className="bg-white bg-opacity-20 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:bg-opacity-30 transition-all duration-300">
                      <FaLocationArrow className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{t('contact.location') || "Location"}</h4>
                      <p className="text-sm text-blue-100">Warsaw, Poland</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 group transition-all duration-300 hover:bg-white hover:bg-opacity-10 p-3 rounded-lg cursor-pointer">
                    <div className="bg-white bg-opacity-20 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:bg-opacity-30 transition-all duration-300">
                      <FaEnvelope className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{t('contact.emailUs') || "Email us"}</h4>
                      <p className="text-sm text-blue-100">kontakt@tomaszgnat.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 group transition-all duration-300 hover:bg-white hover:bg-opacity-10 p-3 rounded-lg cursor-pointer">
                    <div className="bg-white bg-opacity-20 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 group-hover:bg-opacity-30 transition-all duration-300">
                      <FaPhone className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{t('contact.callUs') || "Call us"}</h4>
                      <p className="text-sm text-blue-100">+48 535 330 323</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Card className="bg-white rounded-lg shadow-lg">
                <CardContent className="p-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                {t('contact.form.name') || "Name"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="John Doe" 
                                  {...field} 
                                  className="border-gray-200 focus:border-blue-500" 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                {t('contact.form.email') || "Email"}
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="john@example.com" 
                                  {...field} 
                                  className="border-gray-200 focus:border-blue-500" 
                                  type="email" 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {t('contact.form.subject') || "Subject"}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Project Inquiry" 
                                {...field} 
                                className="border-gray-200 focus:border-blue-500" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {t('contact.form.message') || "Message"}
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your project..." 
                                className="min-h-[120px] border-gray-200 focus:border-blue-500" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="pt-2">
                        <Button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 transition-all duration-300 hover:shadow-lg"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {t('contact.form.sending') || "Sending..."}
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-2">
                              <Send className="h-4 w-4" />
                              {t('contact.form.submit') || "Send Message"}
                            </span>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
