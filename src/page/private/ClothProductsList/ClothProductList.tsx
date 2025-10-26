// ClothProductList.tsx
import CurrencyRupee from '@mui/icons-material/CurrencyRupee';
export function ProductList() {
    const productList = [
        {
            id: "prd1",
            product: "prd1",
            rate: 50,
            stock: 50
        },
        {
            id: "prd2",
            product: "prd2",
            rate: 25,
            stock: 100
        },
        {
            id: "prd3",
            product: "Men's Slim-Fit Jeans",
            rate: 1800,
            stock: 45
        },
        {
            id: "prd4",
            product: "Women's Summer Dress",
            rate: 1250,
            stock: 30
        },
        {
            id: "prd5",
            product: "Unisex Cotton Hoodie",
            rate: 2199,
            stock: 65
        },
        {
            id: "prd6",
            product: "Formal Button-Down Shirt",
            rate: 999,
            stock: 55
        },
        {
            id: "prd7",
            product: "Athletic Leggings (Black)",
            rate: 1550,
            stock: 28
        },
        {
            id: "prd8",
            product: "Kids Graphic T-Shirt (Set of 3)",
            rate: 750,
            stock: 90
        },
        {
            id: "prd9",
            product: "Wool Blend Scarf",
            rate: 450,
            stock: 110
        },
        {
            id: "prd10",
            product: "Denim Jacket",
            rate: 3499,
            stock: 18
        }
    ];
    return (
        <section className="productList w-full cursor-pointer">
            <ul className='flex w-full p-2 dark:text-white flex-col gap-3 '>
                {
                    productList.map((item, index) =>

                        <li key={item.product + index} id={item.id} className='w-full h-fit p-2  flex flex-col dark:bg-gray-800 bg-gray-400'>
                            <h1 className='mb-1'>{item.product}</h1>
                            <section className='flex justify-between items-center-safe gap-4 w-full border-t border-gray-800 dark:border-gray-100'>
                                <div className="flex">
                                    <p>Stock : {item.stock}</p>
                                </div>
                                <div className='flex'>
                                    <p className="font-bold text-xl">
                                        <span className="font-semibold text-center">
                                            <CurrencyRupee className=" w-fit text-sm" />
                                        </span>
                                        {item.rate}/-</p>
                                </div>
                            </section>
                        </li>

                    )
                }
            </ul>
        </section>
    )
}