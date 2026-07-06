import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import GallerySection from "./components/GallerySection";
import BookingSection from "./components/BookingSection";
import BanquetSection from "./components/BanquetSection";
import ReviewsSection from "./components/ReviewsSection";
import ContactsSection from "./components/ContactsSection";
import Footer from "./components/Footer";
import AIChatBot from "./components/AIChatBot";
import CartDrawer from "./components/CartDrawer";
import { CartItem, MenuItem } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Smooth scroll handler to scroll directly and set active section
  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Add Item to Cart
  const handleAddItemToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  // Remove Item from Cart
  const handleRemoveItemFromCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((c) => c.menuItem.id !== item.id);
      }
      return prev.map((c) =>
        c.menuItem.id === item.id ? { ...c, quantity: c.quantity - 1 } : c
      );
    });
  };

  // Clear Cart Entirely
  const handleClearCart = () => {
    setCart([]);
  };

  // Calculate total items count in the shopping cart
  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Map cart items into a quick lookup dictionary of id: quantity
  const cartItemsMap = useMemo(() => {
    const map: { [id: string]: number } = {};
    cart.forEach((c) => {
      map[c.menuItem.id] = c.quantity;
    });
    return map;
  }, [cart]);

  return (
    <div className="relative min-h-screen bg-[#110705] text-stone-100 overflow-hidden">
      {/* Background Decorative Glowing Blobs (Frosted Glass Theme) */}
      <div className="absolute top-[-5%] left-[-5%] w-[500px] h-[500px] bg-amber-950/40 rounded-full blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-orange-950/30 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute top-[45%] left-[-10%] w-[500px] h-[500px] bg-yellow-950/20 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute top-[70%] right-[-5%] w-[650px] h-[650px] bg-amber-900/10 rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-5%] left-[5%] w-[450px] h-[450px] bg-orange-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Premium Navbar */}
      <Navbar
        activeSection={activeSection}
        onSectionChange={handleScrollToSection}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBooking={() => handleScrollToSection("booking")}
        onOpenChatBot={() => setIsChatOpen(true)}
      />

      {/* Main Sections */}
      <main className="space-y-0 relative z-10">
        <Hero
          onOpenBooking={() => handleScrollToSection("booking")}
          onExploreMenu={() => handleScrollToSection("menu")}
          onOpenChatBot={() => setIsChatOpen(true)}
        />

        <MenuSection
          onAddItemToCart={handleAddItemToCart}
          onRemoveItemFromCart={handleRemoveItemFromCart}
          cartItems={cartItemsMap}
        />

        <GallerySection />

        <BookingSection />

        <BanquetSection />

        <ReviewsSection />

        <ContactsSection />
      </main>

      {/* Elegant Footer */}
      <Footer onSectionChange={handleScrollToSection} />

      {/* AI Assistant Chat Bot */}
      <AIChatBot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddItem={handleAddItemToCart}
        onRemoveItem={handleRemoveItemFromCart}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
