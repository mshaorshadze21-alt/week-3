import ProductCard from "./components/ProductCard"
import Card from "./components/Card"

function App() {
 
 return (
   <div className="flex flex-col gap-10 m-10">
     <h1 className="font-bold text-xl">ჩვენი მაღაზია</h1>

    <div className="flex flex-wrap gap-10">
     <ProductCard
       name="ორცხობილა"
       price={250}
       image="☕"
       inStock={true}
       discount={10}
     />


     <ProductCard
       name="სნიკერსი"
       price={45}
       image="📚"
       
     />


     <ProductCard
       name="მიქსერი"
       price={2500}
       image="💻"
       inStock={false}    
       discount={5}
     />


     <ProductCard
       name="მტვერსასტრუტი"
       price={8}
       image="🍦"
       discount={25}
     />

     <ProductCard
       name="მტვერსასტრუტი"
       price={8}
       image="🍦"
       discount={25}
     />

      <ProductCard
       name="მტვერსასტრუტი"
       price={8}
       image="🍦"
       discount={25}
     />


    </div>
   </div>
 );

}

export default App
