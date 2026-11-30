
export class Product {
    //properties: thuộc tính
    id = '';
    name='';
    price = '';
    constructor(){
        //hàm khởi tạo
    }
    //method: phương thức thuần
    showInfo(){
        console.log(`
            id: ${this.id}    
            name: ${this.name}    
            price: ${this.price}    
            
        `);
    }
    //thuộc tính nhưng giá trị là hàm
    showDetail = function () {
        console.log('detail');
    }
    
    showDetailArrow = () => {
        console.log('xyz');
    }

}



class ProductPhone extends Product{

    constructor(){
        super();
        
    }

    showInfo(){
        super.showInfo();
    }

    //show arrow và show Detail không ghi đè dc


}