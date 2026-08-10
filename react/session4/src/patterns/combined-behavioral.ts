/*
Behavioral Pattern Audit

File reviewed: intern-context.tsx


Observer possibility:
Yes.

Reason:
A single state change can trigger multiple independent actions.


Strategy possibility:
Yes.

Reason:
Different behaviours can be extracted instead of growing
if/else conditions.


Refactored structure:

Subject manages events.
Observers react independently.
Strategies handle interchangeable algorithms.
*/


import {
  Subject,
  type Observer
} from './observer.ts'




type PriceChangeEvent = {

  product: string

  oldPrice: number

  newPrice: number

}





class PricingEngine extends Subject {



  updatePrice(
    product: string,
    oldPrice: number,
    newPrice: number
  ): void {


    this.notify({

      product,

      oldPrice,

      newPrice

    })


  }


}





class DiscountAlertObserver
implements Observer {



  update(data: unknown): void {


    const event =
      data as PriceChangeEvent



    const percentage =

      ((event.oldPrice - event.newPrice)
        /
      event.oldPrice) * 100




    if (percentage > 10) {


      console.log(

        `[Discount] ${event.product} dropped by ${percentage.toFixed(2)}% — alert sent`

      )

    }


  }


}





class PriceHistoryObserver
implements Observer {



  update(data: unknown): void {


    const event =
      data as PriceChangeEvent



    console.log(

      `[History] ${event.product}: ${event.oldPrice} -> ${event.newPrice}`

    )


  }


}





class BudgetTrackerObserver
implements Observer {


  private threshold = 2000



  update(data: unknown): void {


    const event =
      data as PriceChangeEvent



    if(event.newPrice < this.threshold){


      console.log(

        `[Budget] ${event.product} is now under budget at ${event.newPrice}`

      )


    }


  }


}





const engine =
  new PricingEngine()



engine.subscribe(
  new DiscountAlertObserver()
)


engine.subscribe(
  new PriceHistoryObserver()
)


engine.subscribe(
  new BudgetTrackerObserver()
)





console.log("\n--- Price Updates ---")



engine.updatePrice(

  "Monitor",

  18999,

  14999

)



engine.updatePrice(

  "Keyboard",

  2499,

  1999

)



engine.updatePrice(

  "Mouse",

  899,

  849

)





/*
Output explanation:


Monitor:
- Discount fires because reduction > 10%
- History always fires
- Budget does not fire because price > 2000


Keyboard:
- Discount fires
- History fires
- Budget fires because price < 2000


Mouse:
- Discount does not fire
- History fires
- Budget fires


Observer + Strategy together:

PricingEngine does not know what observers do.
New behaviours can be added without modifying PricingEngine.

*/