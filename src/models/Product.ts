class Product {

}

// defines product class
async function fetchProductData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = {
                id: "101",
                name: "Apple AirPods Max Silver",
                category: "mobile-accessories"
            }
            resolve(product)
        }, 1000)
    })
}
// displays details
async function displayDetails() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const details = [{
                id: "101",
                total: 23,
                date: "01/26/2026"
            }
            ]
            resolve(details)
        }, 1000)
    })
}
// price and discount
getPriceWithDiscount(discount: 20) {
    return this.price - (this.price * discount) / 100;
  }
}

const prod = new Product("Apple AirPods Max Silver", 100)

console.log(prod.getPriceWithDiscount(20))


