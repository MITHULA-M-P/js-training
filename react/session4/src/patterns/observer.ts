/*
Observer Pattern

notify() is protected because only the Subject should control
when observers are notified.

If notify() was public:
Any external code could manually trigger fake events without
changing the actual state, causing inconsistent behaviour.
*/


export interface Observer {
  update(data: unknown): void
}



export class Subject {


  private observers: Observer[] = []



  subscribe(observer: Observer): void {

    this.observers.push(observer)

  }



  unsubscribe(observer: Observer): void {

    this.observers =
      this.observers.filter(
        item => item !== observer
      )

  }



  protected notify(data: unknown): void {

    this.observers.forEach(
      observer =>
        observer.update(data)
    )

  }

}





export type Order = {

  id: string

  customerEmail: string

  total: number

}





export class OrderStore extends Subject {


  private orders: Order[] = []



  placeOrder(order: Order): void {


    this.orders.push(order)


    this.notify(order)

  }




  cancelOrder(id: string): void {


    const order =
      this.orders.find(
        item => item.id === id
      )



    if (!order) {

      return

    }



    this.orders =
      this.orders.filter(
        item => item.id !== id
      )



    this.notify({

      cancelled: true,

      order

    })

  }





  getOrders(): Order[] {

    return [
      ...this.orders
    ]

  }


}





export class ShipmentQueue
implements Observer {


  update(data: unknown): void {


    const order =
      data as Order



    console.log(

      `[ShipmentQueue] scheduling delivery for ${order.id}`

    )

  }

}





export class EmailService
implements Observer {


  update(data: unknown): void {


    const order =
      data as Order



    console.log(

      `[EmailService] sending confirmation to ${order.customerEmail}`

    )

  }

}





export class AuditLog
implements Observer {


  update(data: unknown): void {


    const order =
      data as Order



    console.log(

      `[AuditLog] recorded order ${order.id} at ${new Date().toISOString()}`

    )

  }

}





export class AnalyticsService
implements Observer {


  update(data: unknown): void {


    const order =
      data as Order



    console.log(

      `[AnalyticsService] tracking purchase event for order ${order.id}, value: ${order.total}`

    )

  }

}





// Demo


const store =
  new OrderStore()



const shipment =
  new ShipmentQueue()


const email =
  new EmailService()


const audit =
  new AuditLog()



store.subscribe(shipment)

store.subscribe(email)

store.subscribe(audit)



console.log("\n--- Orders ---")



store.placeOrder({

  id: "ORD-001",

  customerEmail: "alice@example.com",

  total: 1500

})



store.placeOrder({

  id: "ORD-002",

  customerEmail: "bob@example.com",

  total: 800

})





console.log("\n--- Remove AuditLog ---")



store.unsubscribe(audit)



store.placeOrder({

  id: "ORD-003",

  customerEmail: "carol@example.com",

  total: 200

})





console.log("\n--- Add Analytics ---")


store.subscribe(audit)

store.subscribe(
  new AnalyticsService()
)



store.placeOrder({

  id: "ORD-004",

  customerEmail: "david@example.com",

  total: 3000

})



/*
Observer Trade-off:

Adding AuditLog required only:

store.subscribe(audit)

No change inside OrderStore.

Observer makes extension easy.

However, if many observers exist,
one action can trigger many hidden operations,
making debugging and performance harder.
*/