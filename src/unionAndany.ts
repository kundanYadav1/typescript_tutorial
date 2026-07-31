let instaFllower: number | string = "17k"

let apiRequest: 'pending' | 'success' | 'error' = 'pending'

apiRequest = 'success'

let airlinesSeat: 'aisle' | 'window' | 'middle' = 'window'

airlinesSeat = 'aisle'

const orders = ['12', '20','28', '30', '42']

let currentOrder: string | undefined;
for (let order of orders){
    if (order==='30'){
        currentOrder =order
        break
    }
    currentOrder = "11";
}

console.log(currentOrder);