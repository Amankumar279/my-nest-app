import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products=[
        {id:1,name:"mobile",price:2000},
        
        {id:2,name:"tablet",price:3000}
    ];
    getallproducts(){
        return  this.products;
    }

    getproductid(id:number){
        return this.products.find((product)=>
            product.id===id)
    }
}
