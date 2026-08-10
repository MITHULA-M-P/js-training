type Product = {
 name:string
 price:number
 rating:number
 salesCount:number
}



interface SortStrategy {

 sort(products:Product[]):Product[]

}





class SortByName 
implements SortStrategy {


 sort(products:Product[]):Product[] {

  return [
    ...products
  ].sort(
    (a,b)=>
    a.name.localeCompare(b.name)
  )

 }

}





class SortByPrice 
implements SortStrategy {


 sort(products:Product[]):Product[] {

  return [
   ...products
  ].sort(
   (a,b)=>a.price-b.price
  )

 }

}




class SortByRating
implements SortStrategy {


 sort(products:Product[]):Product[] {

  return [
   ...products
  ].sort(
   (a,b)=>b.rating-a.rating
  )

 }

}





class SortByPopularity
implements SortStrategy {


 sort(products:Product[]):Product[] {


 return [
  ...products
 ].sort(
  (a,b)=>b.salesCount-a.salesCount
 )


 }

}





class SortByPriceDesc
implements SortStrategy {


 sort(products:Product[]):Product[] {


 return [
  ...products
 ].sort(
  (a,b)=>b.price-a.price
 )


 }

}





class ProductCatalogue {


 private strategy:SortStrategy


 constructor(
  strategy:SortStrategy
 ){

  this.strategy=strategy

 }


 setStrategy(
  strategy:SortStrategy
 ):void{

  this.strategy=strategy

 }



 sort(
  products:Product[]
 ):Product[]{

  return this.strategy.sort(products)

 }

}





const products:Product[]=[

{
name:'Keyboard',
price:2499,
rating:4.3,
salesCount:1200
},

{
name:'Monitor',
price:18999,
rating:4.7,
salesCount:340
},

{
name:'Headset',
price:3499,
rating:4.1,
salesCount:870
},

{
name:'Webcam',
price:1999,
rating:3.9,
salesCount:2100
},

{
name:'Mouse',
price:899,
rating:4.5,
salesCount:3400
}

]



const catalogue =
 new ProductCatalogue(
  new SortByName()
 )



console.log(
 'By name:',
 catalogue.sort(products)
 .map(p=>p.name)
)



catalogue.setStrategy(
 new SortByPrice()
)


console.log(
 'By price:',
 catalogue.sort(products)
 .map(p=>p.name)
)



catalogue.setStrategy(
 new SortByRating()
)



console.log(
 'By rating:',
 catalogue.sort(products)
 .map(p=>p.name)
)



catalogue.setStrategy(
 new SortByPopularity()
)



console.log(
 'By popularity:',
 catalogue.sort(products)
 .map(p=>p.name)
)




catalogue.setStrategy(
 new SortByPriceDesc()
)



console.log(
 'By price desc:',
 catalogue.sort(products)
 .map(p=>p.name)
)





// Function based Strategy


type SortFn =
(products:Product[])=>Product[]



const sortByName:SortFn =
p =>
[
...p
].sort(
(a,b)=>a.name.localeCompare(b.name)
)



const sortByPrice:SortFn =
p =>
[
...p
].sort(
(a,b)=>a.price-b.price
)



function applySort(
 products:Product[],
 fn:SortFn
){

 return fn(products)

}



console.log(
'\nFunction Strategy'
)


console.log(
 applySort(products,sortByName)
 .map(p=>p.name)
)



console.log(
 applySort(products,sortByPrice)
 .map(p=>p.name)
)


/*

Strategy Explanation:

The caller uses the same sort() method
for every algorithm.

Adding SortByPriceDesc only required:

- Creating a new class
- Setting the new strategy

Existing strategies and ProductCatalogue
did not change.

*/
