import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
import { renderOrderSummary } from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import {loadProducts,loadProductFetch} from '../data/products.js';
import {loadCart} from '../data/cart.js'
//import '../data/cart-class.js';
//import '../data/car.js';
//import '../data/backend-practice.js';

async function loadPage(){

  try{
    await loadProductFetch();

    await new Promise((resolve) => {
    loadCart(() => {
      resolve('value2');
      });
    });
  } catch(error){
    console.log('unexpected error. please try again later.');
  }
  
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();

}

loadPage();


/*
Promise.all([
  loadProductFetch(),
   new Promise((resolve) => {
  loadCart(() => {
    resolve('value2');
    });
  })

]).then((values) => {
  console.log(values);
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
});
*/

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
  });
}).then(() => {
 return new Promise((resolve) => {
  loadCart(() => {
    resolve();
  });
});
}).then(() => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
});
*/

/*loadProducts(() => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
});
*/

