import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ShoppingCart, Tag, ArrowLeft, Info, Trophy } from "lucide-react"; // أيقونات فخمة
import Error from "./Error";

function ProductDetails() {
  const { productId } = useParams();
  const api_url = "/products.json";
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(api_url);
        const product = res.data.find((p) => Number(p.id) === Number(productId));
        if (!product) {
          setError("المنتج غير موجود");
        } else {
          setData(product);
        }
      } catch (err) {
        setError("خطأ في تحميل البيانات (Error 404)");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [api_url, productId]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-900 text-white text-2xl animate-pulse">
        جاري التحميل ⚽...
      </div>
    );

  if (error) return <Error message={error} />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-700 flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* تأثير إضاءة العشب */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,0,0.1)_0%,transparent_70%)] animate-pulse-slow"></div>

      {/* خطوط ملعب كرة القدم */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="h-full w-[2px] bg-white mx-auto"></div>
        <div className="absolute top-1/2 w-full h-[2px] bg-white"></div>
        <div className="absolute inset-0 border-4 border-white rounded-[40px]"></div>
      </div>

      {/* زر العودة */}


      {/* الكارد */}
      <div className="relative z-10 max-w-6xl w-full bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden transition-transform duration-700 hover:scale-[1.02]">
        {/* صورة المنتج */}
        <div className="md:w-1/2 h-80 md:h-auto relative group overflow-hidden">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
          />
          <span className="absolute top-5 left-5 bg-green-600 text-white px-4 py-1 rounded-full font-semibold text-sm shadow-md animate-bounce">
            {data.category}
          </span>
        </div>

        {/* التفاصيل */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center text-green-900">
          
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-700 via-yellow-400 to-green-400">
            {data.title}
          </h1>

          <div className="flex items-start gap-3 mb-4">
            <Info className="text-green-700 mt-1" size={22} />
            <p className="text-lg text-gray-700 leading-relaxed">{data.descriptionAll}</p>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <Tag className="text-yellow-500" size={22} />
            <p className="text-2xl font-bold text-green-700">السعر: {data.price}</p>
          </div>


          <button className="w-48 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-green-600 via-green-500 to-green-700 text-white font-bold rounded-full shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 hover:brightness-110">
            <ShoppingCart size={22} />
            أضف إلى السلة
          </button>
        </div>
              <Link
        to="/products"
        className="absolute bottom-6 right-2 flex items-center gap-2 text-white bg-green-600 hover:bg-green-500 px-4 py-2 rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
      >
        <ArrowLeft size={20} />
        <span>العودة</span>
      </Link>
      </div>

      {/* تأثير ضوء متحرك */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-30 animate-move-light"></div>

      {/* أرضية متدرجة */}
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-green-950 to-transparent"></div>
    </div>
  );
}

export default ProductDetails;
