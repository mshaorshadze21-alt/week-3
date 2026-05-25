

const ProductCard = ({name, price, inStock = true, discount = 0,}) => {

    const finalPrice = price * (1 - discount / 100);

  return (
    <div className="flex flex-col justify-center items-start gap-2 border-2 border-black w-80 p-5 rounded-md">
        <h2 className="text-lg font-bold">პროდუქტი: {name}</h2>

        {discount > 0 && (
        <span>-{discount}%</span>
        )}

        <p> ფასი: {price}₾</p>

        <p>საბოლოო ფასი: {finalPrice}₾</p>

        {inStock ? (<button>ყიდვა</button>) : (<span>ამოწურულია</span>)}
    </div>
  )
}

export default ProductCard