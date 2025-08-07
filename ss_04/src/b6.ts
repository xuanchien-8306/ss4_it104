type Product = {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount?: number; // optional
};

const listProduct: Product[] = [
   {
    id: "p1",
    name: "Áo sơ mi",
    price: 300_000,
    discount: 20, // giảm 20%
    category: {
      id: "c1",
      name: "Thời trang nam",
    },
  },
  {
    id: "p2",
    name: "Giày thể thao",
    price: 500_000,
    category: {
      id: "c2",
      name: "Giày dép",
    },
  },
  {
    id: "p3",
    name: "Túi xách",
    price: 700_000,
    discount: 10,
    category: {
      id: "c3",
      name: "Phụ kiện",
    },
  },
];

function getFinalPrice(product: Product){
    if(product.discount){
        return product.price * (1-product.discount / 100);
    }
    return product.price
}

function displayProduct(product: Product): void{
    console.log(`Tên: ${product.name}`);
    console.log(`Giá gốc: ${product.price.toLocaleString("vi-VN")} VND`);
    
    const final = getFinalPrice(product);
    if(final !== product.price){
        console.log(`Giá sau giảm: ${final.toLocaleString("vi-VN")} VND`);
    }
    console.log(`Danh mục: ${product.category.name}`);
    console.log(`---------------------------------------`);
    
}

listProduct.forEach(displayProduct);