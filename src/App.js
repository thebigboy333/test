import React, { useState } from "react";
import { ShoppingCart, ShoppingBag, X, Plus, Minus, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "تمر برحي درجة أولى",
    description:
      "تمر برحي عراقي طازج وحلو المذاق، مقطوف بعناية من بساتين بابل.",
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1581001479496-e13d96918d0c?auto=format&fit=crop&q=80&w=600",
    rating: 5,
  },
  {
    id: 2,
    name: "تمر زهدي مكبوس",
    description: "تمر زهدي ممتاز، مثالي للخزن الطويل وللاستخدام اليومي.",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=600",
    rating: 4,
  },
  {
    id: 3,
    name: "تمر خستاوي",
    description: "تمر خستاوي طري ولذيذ، يعتبر من أطيب أنواع التمور العراقية.",
    price: 6000,
    image:
      "https://images.unsplash.com/photo-1596426463990-2e0fce504d60?auto=format&fit=crop&q=80&w=600",
    rating: 5,
  },
  {
    id: 4,
    name: "تمر خضراوي",
    description: "تمر خضراوي غني بالفوائد، طعمه معتدل الحلاوة وقوامه ممتاز.",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1560691023-ca1f2fa5a711?auto=format&fit=crop&q=80&w=600",
    rating: 4,
  },
  {
    id: 5,
    name: "دبس التمر الطبيعي",
    description:
      "دبس تمر عراقي خالص 100% بدون أي إضافات، معبأ في قناني زجاجية.",
    price: 7000,
    image:
      "https://images.unsplash.com/photo-1620853549219-c636f34e6e06?auto=format&fit=crop&q=80&w=600",
    rating: 5,
  },
  {
    id: 6,
    name: "تمر محشي بالجوز",
    description:
      "تشكيلة فاخرة من التمر المحشي بالجوز العراقي الطازج، للضيافة والمناسبات.",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1582583853700-08d2346ba07c?auto=format&fit=crop&q=80&w=600",
    rating: 5,
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-orange-50 font-sans text-gray-800"
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer">
              <ShoppingBag className="h-8 w-8 text-amber-700" />
              <span className="text-2xl font-bold text-amber-900">
                تمور الحسين
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-amber-700 transition-colors"
            >
              <ShoppingCart className="h-7 w-7" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white shadow-sm">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative bg-amber-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596426463990-2e0fce504d60?auto=format&fit=crop&q=80&w=2000"
            alt="Dates background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            أطيب التمور العراقية من النخلة لبيتك
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-amber-100">
            اكتشف تشكيلتنا الفاخرة من التمور الطازجة والمكبوسة. جودة عالية وطعم
            أصيل يذكرك بأيام زمان.
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <button
              onClick={() =>
                document
                  .getElementById("products")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-amber-900 bg-white hover:bg-amber-50 md:py-4 md:text-lg md:px-10 shadow-lg transition-transform hover:scale-105"
            >
              تسوق الآن
            </button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <main
        id="products"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            منتجاتنا المميزة
          </h2>
          <div className="mt-2 h-1 w-24 bg-amber-600 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-orange-100"
            >
              <div className="relative h-64 overflow-hidden group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-amber-800 shadow-sm">
                  {product.price.toLocaleString("ar-IQ")} دينار
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {product.name}
                  </h3>
                  <div className="flex text-amber-500">
                    {[...Array(product.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-6 line-clamp-2 h-12">
                  {product.description}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  أضف إلى السلة
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="h-10 w-10 mx-auto mb-4 text-amber-500" />
          <p className="text-xl font-bold text-white mb-2">تمور الحسين</p>
          <p className="mb-6">
            أجود أنواع التمور العراقية، من بابل إلى كل العراق.
          </p>
          <p className="text-sm text-amber-300/60">
            © {new Date().getFullYear()} تمور الحسين. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="absolute inset-y-0 left-0 max-w-full flex">
            <div className="w-full max-w-md bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6 text-amber-600" />
                  سلة المشتريات
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                    <ShoppingCart className="w-16 h-16 text-gray-300" />
                    <p className="text-lg">سلتك فارغة حالياً</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-amber-600 font-medium hover:text-amber-700"
                    >
                      تصفح المنتجات
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-6">
                    {cart.map((item) => (
                      <li
                        key={item.id}
                        className="flex gap-4 items-center bg-gray-50 p-3 rounded-xl"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg shadow-sm"
                        />
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-gray-900">
                            {item.name}
                          </h3>
                          <p className="text-amber-600 font-medium text-sm mt-1">
                            {item.price.toLocaleString("ar-IQ")} د.ع
                          </p>

                          <div className="flex items-center gap-3 mt-3">
                            <div className="flex items-center bg-white border border-gray-200 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1 text-gray-500 hover:text-amber-600"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-3 py-1 text-sm font-medium border-x border-gray-200">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1 text-gray-500 hover:text-amber-600"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-sm text-red-500 hover:text-red-700 underline"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-gray-100 p-6 bg-gray-50">
                  <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                    <span>المجموع الكلي:</span>
                    <span>{cartTotal.toLocaleString("ar-IQ")} دينار</span>
                  </div>
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                    تأكيد الطلب
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
