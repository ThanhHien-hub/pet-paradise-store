import React, { useState, useEffect } from 'react';
import { ShoppingCart, PawPrint, Search, Star, X, Plus, Minus, Menu, Heart, MapPin, Navigation, Phone } from 'lucide-react';

const CATEGORIES = ['Tất cả', 'Thức ăn', 'Đồ chơi', 'Phụ kiện'];

const PARTNER_STORES = [
  { id: 1, name: 'Meow & Woof Thảo Điền', address: '12 Quốc Hương, Thảo Điền, Q.2, TP. Thủ Đức', phone: '0901 234 567', rating: 4.8 },
  { id: 2, name: 'Pet Mart An Phú', address: '50 Song Hành, An Phú, Q.2, TP. Thủ Đức', phone: '0902 345 678', rating: 4.7 },
  { id: 3, name: 'Trạm Cứu Hộ & Pet Shop Đỗ Xuân Hợp', address: '150 Đỗ Xuân Hợp, Phước Long A, Q.9, TP. Thủ Đức', phone: '0903 456 789', rating: 4.9 },
  { id: 4, name: 'Thế Giới Thú Cưng Q9', address: '200 Lê Văn Việt, Hiệp Phú, Q.9, TP. Thủ Đức', phone: '0904 567 890', rating: 4.6 },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Hạt Royal Canin Kitten cho mèo con',
    category: 'Thức ăn',
    price: 450000,
    size: 'Túi 2kg',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
    tag: 'Bán chạy',
  },
  {
    id: 2,
    name: 'Hạt Pedigree vị Bò & Rau củ (Chó lớn)',
    category: 'Thức ăn',
    price: 320000,
    size: 'Túi 3kg',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Súp thưởng Ciao Churu vị Cá ngừ',
    category: 'Thức ăn',
    price: 650000,
    size: 'Hũ 50 thanh',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1623366302587-bca28c9b3a95?auto=format&fit=crop&w=600&q=80',
    tag: 'Siêu hot',
  },
  {
    id: 4,
    name: 'Cần câu mèo gắn lông vũ kèm chuông',
    category: 'Đồ chơi',
    price: 45000,
    size: 'Dài 50cm',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1615266895738-11f1371cd7e5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Đồ chơi cao su Kong Classic cho chó',
    category: 'Đồ chơi',
    price: 280000,
    size: 'Size M',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
    tag: 'Độ bền cao',
  },
  {
    id: 6,
    name: 'Chuột vải nhồi Cỏ bạc hà (Catnip)',
    category: 'Đồ chơi',
    price: 85000,
    size: 'Set 3 con',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    name: 'Nệm bông gòn êm ái cho thú cưng',
    category: 'Phụ kiện',
    price: 350000,
    size: 'Size L (60x80cm)',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    name: 'Bát sứ ăn chống gù lưng cho mèo',
    category: 'Phụ kiện',
    price: 180000,
    size: 'Dung tích 200ml',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1629237699970-1f953256ccbc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    name: 'Dây dắt chó tự cuốn cao cấp 5m',
    category: 'Phụ kiện',
    price: 250000,
    size: 'Dài 5m, Tải 20kg',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    name: 'Cát đậu nành Tofu khử mùi tốt',
    category: 'Phụ kiện',
    price: 110000,
    size: 'Túi 6 Lít',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=600&q=80',
    tag: 'Bảo vệ môi trường',
  },
  {
    id: 11,
    name: 'Lược chải lông giảm rụng cho Chó/Mèo',
    category: 'Phụ kiện',
    price: 150000,
    size: 'Freesize',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 12,
    name: 'Pate hỗn hợp King\'s Pet (Chó & Mèo)',
    category: 'Thức ăn',
    price: 45000,
    size: 'Lon 380g',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
  }
];

const formatVND = (amount) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let filtered = INITIAL_PRODUCTS;
    
    // Filter by Category
    if (activeCategory !== 'Tất cả') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    // Filter by Search Query
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setProducts(filtered);
  }, [activeCategory, searchQuery]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Optional: Open cart automatically when adding
    // setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
    });
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const cartTotalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center cursor-pointer">
              <PawPrint className="h-8 w-8 text-orange-500 mr-2" />
              <span className="font-bold text-2xl tracking-tight text-gray-900">Pet<span className="text-orange-500">Paradise</span></span>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Tìm kiếm hạt, đồ chơi, phụ kiện..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Nav & Cart */}
            <div className="flex items-center space-x-6">
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="font-medium text-gray-600 hover:text-orange-500 transition-colors">Trang chủ</a>
                <a href="#" className="font-medium text-orange-500">Sản phẩm</a>
                <a href="#" className="font-medium text-gray-600 hover:text-orange-500 transition-colors">Cẩm nang</a>
              </nav>
              
              <button 
                className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </button>
              
              <button className="md:hidden p-2 text-gray-600">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="md:hidden pb-4">
             <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
          </div>
        </div>
      </header>

      {}
      <div className="bg-orange-100 py-12 md:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Dành trọn tình yêu cho <span className="text-orange-500">thú cưng</span> của bạn
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-lg">
              Khám phá bộ sưu tập thức ăn dinh dưỡng, đồ chơi vui nhộn và phụ kiện cao cấp. Đảm bảo sức khỏe và niềm vui mỗi ngày cho các "boss".
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:-translate-y-1">
              Mua sắm ngay
            </button>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80" 
              alt="Happy Dogs" 
              className="rounded-2xl shadow-xl w-full object-cover h-64 md:h-96"
            />
          </div>
        </div>
      </div>

      {}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Sản phẩm nổi bật</h2>
            <p className="text-gray-500">Chất lượng hàng đầu cho chó và mèo</p>
          </div>
          
          {/* Category Filters */}
          <div className="flex space-x-2 mt-4 md:mt-0 overflow-x-auto pb-2 w-full md:w-auto">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeCategory === category 
                    ? 'bg-orange-500 text-white shadow-md' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col">
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                  )}
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider bg-orange-50 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    <div className="flex items-center text-yellow-400 text-sm">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="ml-1 text-gray-600 font-medium">{product.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{product.size}</p>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100">
                    <span className="text-xl font-bold text-gray-900">
                      {formatVND(product.price)}
                    </span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="p-3 bg-gray-900 hover:bg-orange-500 text-white rounded-full transition-colors"
                      title="Thêm vào giỏ hàng"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <PawPrint className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-600">Không tìm thấy sản phẩm nào!</h3>
            <p className="text-gray-400 mt-2">Vui lòng thử lại với từ khóa khác.</p>
          </div>
        )}
      </main>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-12 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="h-8 w-8 text-orange-500 mr-3" />
              Mạng lưới đối tác khu vực Thủ Đức (Q.2 & Q.9)
            </h2>
            <p className="text-gray-600 max-w-3xl text-lg">
              PetParadise liên kết trực tiếp với các cửa hàng thú cưng uy tín. Đảm bảo giao hàng hỏa tốc trong 2h hoặc bạn có thể chọn "Lấy tại trạm" khi thanh toán!
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row h-full lg:h-[500px]">
            {/* Store List */}
            <div className="w-full lg:w-1/3 bg-white overflow-y-auto border-r border-gray-100 p-6 space-y-4">
              {PARTNER_STORES.map(store => (
                <div key={store.id} className="p-5 border border-gray-100 rounded-2xl hover:border-orange-500 hover:shadow-md transition-all cursor-pointer group bg-gray-50 hover:bg-white">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-orange-500 transition-colors mb-2">{store.name}</h3>
                  <div className="flex items-start text-gray-500 text-sm mb-3">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-gray-400" />
                    <span className="leading-tight">{store.address}</span>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center text-gray-600 text-sm font-medium">
                      <Phone className="h-4 w-4 mr-2 text-green-500" />
                      {store.phone}
                    </div>
                    <div className="flex items-center text-yellow-400 text-sm font-medium">
                      <Star className="h-4 w-4 fill-current mr-1" />
                      <span className="text-gray-700">{store.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Map Iframe Placeholder */}
            <div className="w-full lg:w-2/3 h-[400px] lg:h-full bg-gray-100 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125413.79331818131!2d106.721477!3d10.803783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752701a34a5d5f%3A0x30056b2fdf668565!2zUXXhuq1uIDIsIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2s!4v1680000000000!5m2!1svi!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ cửa hàng đối tác Thủ Đức"
                className="absolute inset-0"
              ></iframe>
              
              {/* Floating Badge on Map */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center">
                <Navigation className="h-4 w-4 text-orange-500 mr-2" />
                <span className="text-sm font-bold text-gray-800">Hiển thị {PARTNER_STORES.length} đối tác gần bạn</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5 flex justify-between items-center border-b border-gray-100">
          <div className="flex items-center">
            <ShoppingCart className="h-6 w-6 text-gray-900 mr-2" />
            <h2 className="text-xl font-bold text-gray-900">Giỏ hàng ({cartItemCount})</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <ShoppingCart className="h-16 w-16 text-gray-200 mb-4" />
              <p className="text-gray-500 font-medium">Giỏ hàng của bạn đang trống</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-2 bg-orange-50 text-orange-600 rounded-full font-medium hover:bg-orange-100 transition-colors"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map(item => (
                <li key={item.id} className="flex gap-4">
                  <div className="h-20 w-20 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2 pr-4">{item.name}</h4>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.size}</p>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm font-bold text-gray-900">{formatVND(item.price)}</span>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 text-gray-600 hover:text-orange-500 disabled:opacity-50"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 text-gray-600 hover:text-orange-500"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between text-base font-bold text-gray-900 mb-4">
              <span>Tổng cộng:</span>
              <span className="text-orange-500">{formatVND(cartTotalAmount)}</span>
            </div>
            <p className="text-xs text-gray-500 mb-4 text-center">Phí vận chuyển sẽ được tính ở bước thanh toán.</p>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-colors">
              Tiến hành thanh toán
            </button>
          </div>
        )}
      </div>

      {}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <PawPrint className="h-8 w-8 text-orange-500 mr-2" />
                <span className="font-bold text-2xl tracking-tight text-gray-900">Pet<span className="text-orange-500">Paradise</span></span>
              </div>
              <p className="text-gray-500 max-w-sm mb-6">
                Sứ mệnh của chúng tôi là mang lại những sản phẩm chất lượng nhất, giúp thú cưng của bạn luôn khỏe mạnh và hạnh phúc mỗi ngày.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Liên kết nhanh</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Về chúng tôi</a></li>
                <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Góc kiến thức</a></li>
                <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Chính sách giao hàng</a></li>
                <li><a href="#" className="text-gray-500 hover:text-orange-500 transition-colors">Nhận nuôi thú cưng</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Liên hệ</h4>
              <ul className="space-y-3 text-gray-500">
                <li>Hotline: 1900 xxxx</li>
                <li>Email: hello@petparadise.vn</li>
                <li>Địa chỉ: Quận 1, TP. Hồ Chí Minh</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">© 2026 PetParadise Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}