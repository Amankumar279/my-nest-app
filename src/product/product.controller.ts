import { Controller,Get ,Param} from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
    constructor(private readonly productService:ProductService){}
    @Get()
    getproducts(){
        return this.productService.getallproducts();
    }
    @Get(':id')
    getproduct(@Param('id') id:String){
        return this.productService.getproductid(Number(id));
    }
}
