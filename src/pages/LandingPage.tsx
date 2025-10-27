"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Wrench, Droplet, Zap, Home, MessageSquareText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { showSuccess, showError } from "@/utils/toast";

const LandingPage = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend.
    // For now, we'll just show a success toast.
    showSuccess("Your message has been sent! We'll get back to you shortly.");
    // You might want to clear the form fields here
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 min-h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-[url('/public/placeholder.svg')] bg-cover bg-center"
          aria-hidden="true"
        ></div>
        <div className="absolute inset-0 bg-blue-900 opacity-70" aria-hidden="true"></div> {/* Dark overlay for text readability */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Expert Plumber in Brussels
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            24/7 Emergency Service for all your plumbing needs in Brussels and surrounding areas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-8 text-lg rounded-full shadow-lg transition-transform transform hover:scale-105">
              <Phone className="mr-2 h-5 w-5" /> Call Now: +32 2 123 45 67
            </Button>
            <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold py-3 px-8 text-lg rounded-full shadow-lg transition-transform transform hover:scale-105">
              Request a Free Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-blue-800 dark:text-blue-300">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Droplet className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">Emergency Plumbing</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Burst pipes, major leaks, and urgent repairs. We're available 24/7.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Wrench className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">Leak Detection & Repair</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Advanced techniques to quickly find and fix leaks, preventing further damage.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Zap className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">Drain Cleaning</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Effective solutions for clogged drains, sinks, toilets, and sewer lines.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Home className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">Boiler Services</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Installation, repair, and maintenance for all types of boilers.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <MessageSquareText className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">Bathroom & Kitchen Plumbing</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Installations, repairs, and upgrades for your kitchen and bathroom fixtures.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <Wrench className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4" />
                <CardTitle className="text-xl font-semibold">General Plumbing Repairs</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                From dripping faucets to water heater issues, we handle all general repairs.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-blue-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-blue-800 dark:text-blue-300">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 shadow-lg dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <span className="text-5xl mb-4 text-blue-600 dark:text-blue-400">⏱️</span>
                <CardTitle className="text-xl font-semibold">Fast & Reliable</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Prompt response times and efficient service to get your plumbing fixed quickly.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <span className="text-5xl mb-4 text-blue-600 dark:text-blue-400">✅</span>
                <CardTitle className="text-xl font-semibold">Experienced Professionals</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                Our team consists of certified and highly experienced plumbers.
              </CardContent>
            </Card>
            <Card className="p-6 shadow-lg dark:bg-gray-700 dark:border-gray-600">
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <span className="text-5xl mb-4 text-blue-600 dark:text-blue-400">💰</span>
                <CardTitle className="text-xl font-semibold">Transparent Pricing</CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-700 dark:text-gray-300">
                No hidden fees. You'll know the cost upfront before any work begins.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-blue-800 dark:text-blue-300">Get in Touch</h2>
          <p className="text-lg mb-8 text-gray-700 dark:text-gray-300">
            Have a plumbing emergency or need a quote? Fill out the form below or call us directly.
          </p>
          <Card className="p-8 shadow-xl dark:bg-gray-700 dark:border-gray-600">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="sr-only">Name</Label>
                <Input id="name" type="text" placeholder="Your Name" required className="p-3 text-lg dark:bg-gray-600 dark:text-gray-50 dark:border-gray-500" />
              </div>
              <div>
                <Label htmlFor="email" className="sr-only">Email</Label>
                <Input id="email" type="email" placeholder="Your Email" required className="p-3 text-lg dark:bg-gray-600 dark:text-gray-50 dark:border-gray-500" />
              </div>
              <div>
                <Label htmlFor="phone" className="sr-only">Phone</Label>
                <Input id="phone" type="tel" placeholder="Your Phone Number (Optional)" className="p-3 text-lg dark:bg-gray-600 dark:text-gray-50 dark:border-gray-500" />
              </div>
              <div>
                <Label htmlFor="message" className="sr-only">Message</Label>
                <Textarea id="message" placeholder="Tell us about your plumbing needs..." rows={5} required className="p-3 text-lg dark:bg-gray-600 dark:text-gray-50 dark:border-gray-500" />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 text-lg rounded-md shadow-md transition-colors">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Brussels Plumber. All rights reserved.</p>
          <p className="mt-2">Serving Brussels, Belgium</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;