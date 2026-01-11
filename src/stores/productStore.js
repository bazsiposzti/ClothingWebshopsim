import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

import productData from '../assets/products.json'

const products = productData;

export const useProductStore = defineStore('product', {
    state: () => ({
        products: products,
        cart: [],
        
    }),

    getters: {
        cartItemCount() {
            let sum = 0

            this.cart.forEach(item => {
                sum += item.quantity
            })

            return sum;
        },

        priceSum() {
            return this.cart.reduce((total, cartItem) => {
                const product = this.products.find(p => p.id === cartItem.id);

                if(product){
                    return total + (product.price * cartItem.quantity)
                }
                
                return total
            }, 0)
        }
    },

    actions: {
        addToCart(id)  {
            const product = this.products.find(p => p.id === id)

            if(product && product.stock > 0) {
                const inCartProduct = this.cart.find(i => i.id == product.id)

                if(inCartProduct){
                    inCartProduct.quantity++
                } else {
                    this.cart.push({id : product.id, quantity: 1})
                }
            
                product.stock--
            }
        },

        removeFromCart(id) {
            const product = this.products.find(p => p.id === id)
            const inCartProduct = this.cart.find(i => i.id == product.id)

            if(inCartProduct) {
                product.stock++

                if(inCartProduct.quantity > 1){
                    inCartProduct.quantity--
                } else { 
                    this.cart = this.cart.filter(item => item.id !== id)
                }
            }
        },

        removeLineItem(id) {
            const product = this.products.find(p => p.id === id);
            const inCartProduct = this.cart.find(i => i.id == id);

            if (inCartProduct && product) {
                
                product.stock += inCartProduct.quantity;
                
                this.cart = this.cart.filter(item => item.id !== id);
            }
        },

        emptyCart() {
            this.cart.forEach(item => {
                const product = this.products.find(p => p.id === item.id);
                if (product) {
                    product.stock += item.quantity;
                }
            });
            this.cart = [];
        }
    }

    
})

