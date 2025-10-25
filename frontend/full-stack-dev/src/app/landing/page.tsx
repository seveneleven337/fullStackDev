// app/page.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@headlessui/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ChartLine,
  Lightning,
  LightningIcon,
  ShieldChevronIcon,
} from "@phosphor-icons/react";

export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Navigation */}
      <Navbar />
      {/* Hero Section */}
      <section className="mt-8 sm:mt-12 lg:mt-16 px-4 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24 text-center md:text-left">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-4">
          {/* right content */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Manage Your Inventory
              <span className="block text-blue-600">Effortlessly</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              ShelfMate helps you track, manage, and optimize your inventory in
              real-time. Say goodbye to stockouts and hello to streamlined
              operations.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Link href="/login">
                <Button className="rounded bg-white px-4 py-2 text-sm text-black  data-hover:bg-gray-200">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/login">
                <Button className="rounded bg-button px-4 py-2 text-sm text-white hover:bg-button/80">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
          {/* left content */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/landingPageBox.jpg"
              alt="ShelfMate inventory management dashboard"
              width={600}
              height={400}
              className="rounded-lg w-full max-w-md object-cover"
            />
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Why Choose ShelfMate?</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md w-full sm:w-64 transition-transform hover:scale-105">
            <div className="flex items-center justify-center text-4xl mb-3">
              <ChartLine size={44} color="#ec7322" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-Time Analytics</h3>
            <p className="text-gray-600">
              Get instant insights into your stock levels, trends, and
              performance metrics.
            </p>
          </div>
          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md w-full sm:w-64 transition-transform hover:scale-105">
            <div className="flex items-center justify-center text-4xl mb-3">
              <ShieldChevronIcon color="#242324" size={44} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
            <p className="text-gray-600">
              Your data is protected with enterprise-grade security and
              automatic backups.
            </p>
          </div>
          {/* Card 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md w-full sm:w-64 transition-transform hover:scale-105">
            <div className="flex items-center justify-center text-4xl mb-3">
              <LightningIcon size={44} color="#f5e324" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-600">
              Optimized performance ensures smooth operations even with
              thousands of items.
            </p>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer />
    </div>
  );
}
