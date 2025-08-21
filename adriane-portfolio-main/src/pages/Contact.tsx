import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Linkedin, Send, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="w-full fixed top-0 z-50 glass-morphism border-b border-white/20">
        <nav className="container flex items-center justify-between py-4">
          <ScrollReveal delay={100}>
            <a 
              href="/" 
              className="font-heading text-2xl text-primary hover:text-accent transition-all duration-300 hover:scale-105" 
              aria-label="Home - David Cheruga"
            >
              David Cheruga
            </a>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="flex items-center space-x-6">
              <a 
                href="/#about" 
                className="story-link text-primary font-medium hover:text-accent transition-colors duration-300"
              >
                About Me
              </a>
              <a 
                href="/#experience" 
                className="story-link text-primary font-medium hover:text-accent transition-colors duration-300"
              >
                Experience
              </a>
              <a 
                href="/#services" 
                className="story-link text-primary font-medium hover:text-accent transition-colors duration-300"
              >
                Services
              </a>
              <a 
                href="/contact" 
                className="story-link text-accent font-medium transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </ScrollReveal>
        </nav>
      </header>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-muted/10">
          <div className="container max-w-4xl">
            <ScrollReveal>
              <div className="text-center space-y-8">
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-bold leading-tight">
                  Let's work <span className="gradient-text">together</span>.
                </h1>
                <p className="text-xl md:text-2xl text-paragraph max-w-2xl mx-auto leading-relaxed">
                  Whether you're a student, startup, or just looking for direction, I'm here to help.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              
              {/* Contact Form */}
              <ScrollReveal delay={200}>
                <div className="glass-morphism p-8 rounded-3xl border border-gray-100">
                  <div className="mb-8">
                    <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-4">
                      Send a Message
                    </h2>
                    <p className="text-paragraph">
                      Fill out the form below and I'll get back to you within 24 hours.
                    </p>
                  </div>

                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
                      <h3 className="font-heading text-xl text-primary font-bold mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-paragraph">
                        Thank you for reaching out. I'll respond to your message soon.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-primary font-medium">
                            Name *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="bg-white border-gray-200 focus:border-accent focus:ring-accent rounded-xl"
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-primary font-medium">
                            Email *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="bg-white border-gray-200 focus:border-accent focus:ring-accent rounded-xl"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-primary font-medium">
                          Subject *
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="bg-white border-gray-200 focus:border-accent focus:ring-accent rounded-xl"
                          placeholder="What would you like to discuss?"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-primary font-medium">
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="bg-white border-gray-200 focus:border-accent focus:ring-accent rounded-xl resize-none"
                          placeholder="Tell me more about your project or question..."
                        />
                      </div>
                      
                      <Button
                        type="submit"
                        className="w-full bg-accent text-white hover:bg-yellow hover:text-primary py-6 rounded-xl font-heading font-bold text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                      >
                        <Send size={24} />
                        <span>Send Message</span>
                      </Button>
                    </form>
                  )}
                </div>
              </ScrollReveal>

              {/* Direct Contact Info */}
              <ScrollReveal delay={400}>
                <div className="space-y-12">
                  
                  {/* Contact Details */}
                  <div className="glass-morphism p-8 rounded-3xl border border-gray-100">
                    <h3 className="font-heading text-2xl text-primary font-bold mb-8">
                      Let's Connect
                    </h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4 group">
                        <div className="w-12 h-12 bg-gradient-to-r from-accent to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Mail className="text-white" size={24} />
                        </div>
                        <div>
                          <p className="text-paragraph/60 text-sm font-medium">Email</p>
                          <a 
                            href="mailto:dcheruga@gmail.com"
                            className="text-primary font-semibold text-lg hover:text-accent transition-colors duration-300"
                          >
                            dcheruga@gmail.com
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 group">
                        <div className="w-12 h-12 bg-gradient-to-r from-accent to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Linkedin className="text-white" size={24} />
                        </div>
                        <div>
                          <p className="text-paragraph/60 text-sm font-medium">LinkedIn</p>
                          <a 
                            href="https://linkedin.com/in/davidcheruga" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary font-semibold text-lg hover:text-accent transition-colors duration-300"
                          >
                            linkedin.com/in/davidcheruga
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quote Section */}
                  <div className="glass-morphism p-8 rounded-3xl border border-gray-100 text-center">
                    <blockquote className="space-y-4">
                      <p className="text-lg md:text-xl text-primary font-medium italic leading-relaxed">
                        "I believe in the power of intentional growth and authentic connections. 
                        Every conversation is an opportunity to learn, share, and create positive impact."
                      </p>
                      <footer className="text-accent font-semibold">
                        — David Cheruga
                      </footer>
                    </blockquote>
                  </div>

                  {/* Response Time */}
                  <div className="bg-yellow/20 border-l-4 border-accent p-6 rounded-r-xl">
                    <h4 className="font-heading text-lg text-primary font-bold mb-2">
                      Quick Response Time
                    </h4>
                    <p className="text-paragraph text-base">
                      I typically respond to messages within 24 hours. For urgent matters, 
                      feel free to mention it in your subject line.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold">David Cheruga</h3>
              <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8 text-white/80">
                <a 
                  href="mailto:dcheruga@gmail.com"
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
                >
                  <Mail size={16} />
                  <span>dcheruga@gmail.com</span>
                </a>
                <a 
                  href="https://linkedin.com/in/davidcheruga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
                >
                  <Linkedin size={16} />
                  <span>linkedin.com/in/davidcheruga</span>
                </a>
              </div>
            </div>
            
            <div className="border-t border-white/20 pt-6">
              <p className="text-white/60 italic text-lg">
                "Helping others thrive is the greatest form of success."
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;