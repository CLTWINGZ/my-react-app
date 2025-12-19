import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/productlistpage"); // navigates to product listing page
  };

  return (
    <div className="landing-page">
      <div className="overlay">
        <h1 className="company-name">Wingz Online Store</h1>
       <p className="company-desc">
        Wingz Online Store is a dedicated and innovative online shopping platform designed specifically for girls who love to explore fashion, accessories, and lifestyle products with a touch of style and creativity. Our mission is to make online shopping a seamless, enjoyable, and safe experience by offering a carefully curated selection of products that reflect the latest trends while maintaining quality and uniqueness. From trendy apparel and accessories to beauty products and lifestyle essentials, we ensure that every item in our collection meets our high standards and brings value to our customers.
        </p>
        <p className="company-desc">
            At Wingz Online Store, we believe that shopping should be more than just a transaction—it should be an experience that sparks joy and inspires creativity. Our team constantly researches emerging trends, collaborates with talented designers, and monitors customer feedback to make sure we provide products that not only look great but also enhance everyday life. We aim to empower our customers to express their individuality and personal style with confidence.
        </p>
         <p className="company-desc">
            Our website is designed with user-friendliness in mind, offering intuitive navigation, detailed product descriptions, and high-quality images so that customers can make informed decisions easily. Security and reliability are at the heart of everything we do, ensuring safe payments, smooth order processing, and timely deliveries. Customer satisfaction is our top priority, and we go the extra mile to provide exceptional support whenever needed.
        </p>
         <p className="company-desc">
            Wingz Online Store is more than just a shopping destination; it is a community where girls can explore, discover, and enjoy the latest trends in fashion and lifestyle. By combining style, quality, and convenience, we strive to create a platform where every customer feels valued, inspired, and excited to return for more. Whether you are looking for the perfect gift, updating your wardrobe, or exploring new trends, Wingz Online Store is your ultimate destination for stylish, fun, and meaningful shopping experiences.
        </p>
        



        <button className="get-started-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
