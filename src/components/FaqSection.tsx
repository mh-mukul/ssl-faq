
import React, { useState } from 'react';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from '@/components/ui/accordion';
import { ArrowRight, BarChart3, FileText, Globe, HelpCircle, Settings, Users } from 'lucide-react';
import CategoryCard from './CategoryCard';

const categories = [
  {
    id: 1,
    title: 'Getting Started',
    description: 'Essential information for new users',
    icon: <FileText className="h-6 w-6" />,
    count: 24
  },
  {
    id: 2,
    title: 'Account & Billing',
    description: 'Manage your account and payments',
    icon: <Users className="h-6 w-6" />,
    count: 18
  },
  {
    id: 3,
    title: 'Technical Issues',
    description: 'Solutions for common problems',
    icon: <Settings className="h-6 w-6" />,
    count: 32
  },
  {
    id: 4,
    title: 'Services',
    description: 'Information about our product lines',
    icon: <BarChart3 className="h-6 w-6" />,
    count: 15
  },
  {
    id: 5,
    title: 'APIs',
    description: 'Developer documentation and guides',
    icon: <Globe className="h-6 w-6" />,
    count: 28
  },
  {
    id: 6,
    title: 'General Questions',
    description: 'Other frequently asked questions',
    icon: <HelpCircle className="h-6 w-6" />,
    count: 21
  }
];

const faqItems = [
  {
    id: 'faq-1',
    question: 'How do I create an account?',
    answer: 'To create an account, click on the "Get Started" button in the top right corner of the page. Fill in your details in the registration form and submit. You\'ll receive a confirmation email to verify your account.'
  },
  {
    id: 'faq-2',
    question: 'What payment methods do you accept?',
    answer: 'We accept credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. For enterprise customers, we also offer invoicing options. Please contact our sales team for more information.'
  },
  {
    id: 'faq-3',
    question: 'How can I reset my password?',
    answer: 'Click on the "Login" button, then select "Forgot Password". Enter your email address and you\'ll receive instructions to reset your password. For security reasons, password reset links expire after 24 hours.'
  },
  {
    id: 'faq-4',
    question: 'What is your refund policy?',
    answer: 'We offer a 30-day money-back guarantee for all our subscription plans. If you\'re not satisfied with our service, contact our support team within 30 days of your purchase for a full refund.'
  },
  {
    id: 'faq-5',
    question: 'How do I contact customer support?',
    answer: 'You can contact our customer support team via email at support@sslwireless.com, through the live chat on our website, or by calling our support hotline at +1-800-123-4567. Our support team is available 24/7.'
  }
];

const FaqSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] rounded-full bg-ssl-blue/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Categories */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h2>
            <p className="text-ssl-gray max-w-2xl mx-auto">
              Find the answers you need by exploring our categorized knowledge base
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                title={category.title}
                description={category.description}
                icon={category.icon}
                count={category.count}
              />
            ))}
          </div>
        </div>
        
        {/* Popular Questions */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Questions</h2>
            <p className="text-ssl-gray max-w-2xl mx-auto">
              Quick answers to the questions we get asked the most
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-subtle p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-b border-ssl-blue/10 last:border-0">
                  <AccordionTrigger className="hover:text-ssl-blue text-left py-4">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-ssl-gray pb-4 pr-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-ssl-gray mb-4">Still have questions?</p>
            <a 
              href="#" 
              className="inline-flex items-center text-ssl-blue hover:underline font-medium"
            >
              Contact our support team <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
