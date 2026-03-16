"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterBase from '@/components/sections/footer/FooterBase';
import { CheckCircle, Crown, Gamepad2, Heart, HelpCircle, Sparkles, Star, Trophy, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="floatingGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="GameHub"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Products", id: "products" },
            { name: "Pricing", id: "pricing" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Now", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Level Up Your Gaming Experience"
          description="Discover premium gaming gear, consoles, and accessories from the world's top brands. Find everything you need to dominate your favorite games."
          tag="Gaming Destination"
          tagIcon={Gamepad2}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Shop Products", href: "#products" },
            { text: "View Deals", href: "#pricing" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/empty-room-with-couch-middle-gaming-computer-background_482257-29618.jpg", imageAlt: "Professional gaming setup with RGB lighting" },
            { imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-retro-gaming-poster-template_23-2150895153.jpg", imageAlt: "Latest gaming consoles collection" },
            { imageSrc: "http://img.b2bpic.net/free-photo/gradient-illuminated-neon-gaming-desk-setup-with-keyboard_23-2149529412.jpg", imageAlt: "Gaming peripherals and accessories" },
            { imageSrc: "http://img.b2bpic.net/free-photo/side-view-boys-playing-living-room_23-2148243633.jpg", imageAlt: "Competitive FPS gaming action" },
            { imageSrc: "http://img.b2bpic.net/free-vector/flat-game-streamer-concept-elements_23-2148965168.jpg", imageAlt: "VR gaming immersive experience" },
            { imageSrc: "http://img.b2bpic.net/free-vector/kawaii-retro-video-games-stickers-collection_52683-70531.jpg", imageAlt: "Retro vintage gaming collection" }
          ]}
          mediaAnimation="slide-up"
          ariaLabel="Hero section"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Featured Gaming Products"
          description="Handpicked selection of top-rated gaming equipment. Everything in stock and ready to ship."
          tag="Best Sellers"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Products", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "laptop-1",              brand: "ASUS",              name: "ROG Gaming Laptop RTX 4090",              price: "$2,499",              rating: 5,
              reviewCount: "487",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-gaming-setup-arrangement_23-2149680238.jpg",              imageAlt: "ASUS ROG Gaming Laptop"
            },
            {
              id: "monitor-1",              brand: "LG",              name: "UltraGear 27\" 240Hz Monitor",              price: "$799",              rating: 5,
              reviewCount: "623",              imageSrc: "http://img.b2bpic.net/free-photo/computer-curvy-monitor-digital-device_53876-96835.jpg",              imageAlt: "LG UltraGear Gaming Monitor"
            },
            {
              id: "keyboard-1",              brand: "Corsair",              name: "K100 Mechanical RGB Keyboard",              price: "$249",              rating: 5,
              reviewCount: "891",              imageSrc: "http://img.b2bpic.net/free-photo/male-video-editor-hands-works-with-footage-video-his-control-panel-personal-computer-he-works-creative-office-studio-home-neon-lights_158595-7566.jpg",              imageAlt: "Corsair K100 Gaming Keyboard"
            }
          ]}
          ariaLabel="Product section"
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Why GameHub is Your Ultimate Gaming Destination" }
          ]}
          buttons={[{ text: "Learn More", href: "#" }]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="About section"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSixteen
          title="What Sets Us Apart"
          description="Premium quality, competitive prices, and unmatched customer service. We're passionate about gaming and it shows."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          tag="Why Choose Us"
          tagIcon={Trophy}
          tagAnimation="slide-up"
          negativeCard={{
            items: ["Limited selection", "Poor customer support", "High shipping costs", "Unreliable warranty"]
          }}
          positiveCard={{
            items: ["10,000+ products in stock", "24/7 expert support", "Free shipping on $50+", "5-year extended warranty available"]
          }}
          ariaLabel="Feature comparison section"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Membership Plans"
          description="Choose the plan that fits your gaming lifestyle. Unlock exclusive perks and save on every purchase."
          tag="Special Offers"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Plans", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          plans={[
            {
              id: "basic",              badge: "Popular",              badgeIcon: Star,
              price: "Free",              subtitle: "For casual gamers",              features: ["Access to product catalogs", "Standard shipping", "Member support", "Exclusive newsletters"],
              buttons: [{ text: "Get Started", href: "#" }]
            },
            {
              id: "pro",              badge: "Best Value",              badgeIcon: Zap,
              price: "$99/year",              subtitle: "For serious gamers",              features: ["Everything in Free plan", "Free shipping on all orders", "10% discount on everything", "Early access to new products", "Priority customer support"],
              buttons: [{ text: "Upgrade Now", href: "#" }]
            },
            {
              id: "elite",              badge: "Premium",              badgeIcon: Crown,
              price: "$249/year",              subtitle: "For gaming enthusiasts",              features: ["Everything in Pro plan", "Free overnight shipping", "20% discount on everything", "Exclusive gaming events", "Dedicated account manager", "Extended warranty on all purchases"],
              buttons: [{ text: "Join Elite", href: "#" }]
            }
          ]}
          ariaLabel="Pricing section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Gamers Are Saying"
          description="Join thousands of satisfied gamers who trust GameHub for their gaming needs."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Customer Reviews"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              title: "Amazing Selection and Fast Shipping",              quote: "GameHub has everything I need for my gaming setup. The selection is incredible and shipping is lightning fast. Highly recommended!",              name: "Alex Chen",              role: "Professional Streamer",              imageSrc: "http://img.b2bpic.net/free-photo/brunette-young-woman-playing-video-games-looking-positive-happy-standing-smiling-with-confident-smile-showing-teeth_839833-27622.jpg",              imageAlt: "happy gamer gaming experience"
            },
            {
              id: "2",              title: "Best Prices I've Found",              quote: "I compared prices across multiple retailers and GameHub consistently offers the best deals. Their customer service is also top-notch.",              name: "Jordan Smith",              role: "Gaming YouTuber",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-with-headphones-couch_23-2149005163.jpg",              imageAlt: "gamer with gaming setup"
            },
            {
              id: "3",              title: "Exceptional Customer Support",              quote: "Had an issue with my order and their support team resolved it within hours. This is the kind of service that keeps me coming back.",              name: "Sam Rodriguez",              role: "Esports Manager",              imageSrc: "http://img.b2bpic.net/free-photo/pro-gamer-broadcasting-gameplay-front-internet-audience_482257-77071.jpg",              imageAlt: "gaming enthusiast portrait headshot"
            },
            {
              id: "4",              title: "My Go-To Gaming Store",              quote: "Been shopping with GameHub for 2 years now. Consistently great products, fair prices, and reliable shipping every time.",              name: "Morgan Taylor",              role: "Gaming Coach",              imageSrc: "http://img.b2bpic.net/free-photo/middle-age-greyhaired-woman-streamer-playing-video-game-using-computer-gaming-room_839833-20313.jpg",              imageAlt: "gamer smile gaming portrait"
            }
          ]}
          ariaLabel="Testimonials section"
        />
      </div>

      <div id="partners" data-section="partners">
        <SocialProofOne
          title="Trusted by Gaming's Biggest Brands"
          description="We partner with industry leaders to bring you authentic, verified gaming products."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Official Partners"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          names={["Steam", "PlayStation", "Xbox", "NVIDIA", "Corsair", "Razer", "Logitech"]}
          logos={[
            "http://img.b2bpic.net/free-vector/gaming-logo-template_23-2149588442.jpg",            "http://img.b2bpic.net/free-psd/gaming-template-design_23-2151755970.jpg",            "http://img.b2bpic.net/free-psd/esport-social-media-post-template-design_23-2149109448.jpg",            "http://img.b2bpic.net/free-vector/flat-design-technology-vertical-business-card_23-2149167835.jpg",            "http://img.b2bpic.net/free-vector/flat-design-vs-logo-template_23-2149477251.jpg",            "http://img.b2bpic.net/free-photo/close-up-joyful-influencer-endorsing-wireless-mouse-from-sponsor-showing-functionalities_482257-121679.jpg",            "http://img.b2bpic.net/free-photo/wireless-earbuds-with-neon-cyberpunk-style-lighting_23-2151074251.jpg"
          ]}
          showCard={true}
          ariaLabel="Social proof section"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common questions about our products, shipping, and policies."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Help Center"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqsAnimation="slide-up"
          mediaAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "What payment methods do you accept?",              content: "We accept all major credit cards, PayPal, Apple Pay, Google Pay, and cryptocurrency. All transactions are encrypted and secure."
            },
            {
              id: "2",              title: "How long does shipping take?",              content: "Standard shipping takes 3-5 business days. Free shipping on orders over $50. Express overnight shipping available for Pro and Elite members."
            },
            {
              id: "3",              title: "What's your return policy?",              content: "30-day money-back guarantee on all products. No questions asked. If you're not satisfied, we'll process a full refund within 48 hours."
            },
            {
              id: "4",              title: "Do you offer warranties?",              content: "All products come with manufacturer warranties. Elite members get 5-year extended warranty coverage on electronics."
            },
            {
              id: "5",              title: "Are your products authentic?",              content: "100% authentic. We're official retailers for all major brands. Every product comes with genuine packaging and documentation."
            },
            {
              id: "6",              title: "How can I track my order?",              content: "You'll receive a tracking number via email within 24 hours of purchase. Track your package in real-time through our website or carrier."
            }
          ]}
          ariaLabel="FAQ section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="GameHub"
          copyrightText="© 2025 GameHub. All rights reserved. Gaming excellence delivered."
          columns={[
            {
              title: "Shop",              items: [
                { label: "Gaming PCs", href: "#products" },
                { label: "Consoles", href: "#products" },
                { label: "Peripherals", href: "#products" },
                { label: "Accessories", href: "#products" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Customer Service", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" },
                { label: "FAQ", href: "#faq" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Accessibility", href: "#" }
              ]
            }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}