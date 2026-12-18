import{o as u,p as o}from"./hd-c-XUQ5BCQO.js";import{b as I,h as S,i as y}from"./hd-c-WZOUJL7A.js";var t=I(S());var h=I(y()),d=`
  id
  checkoutUrl
  totalQuantity
  cost { totalAmount { amount currencyCode } }
  lines(first: 50) {
    nodes {
      id
      quantity
      sellingPlanAllocation { sellingPlan { name } }
      merchandise { ... on ProductVariant { id title product { title } image { url altText } } }
    }
  }
`,$=(c,e,a)=>a?{merchandiseId:c,quantity:e,sellingPlanId:a}:{merchandiseId:c,quantity:e},m=(0,t.createContext)(null),p="hd_cart_id";function g(){try{return localStorage.getItem(p)}catch{return null}}function D(c){try{localStorage.setItem(p,c)}catch{}}function k({children:c}){let[e,a]=(0,t.useState)(null),[L,f]=(0,t.useState)(!1),[w,i]=(0,t.useState)(!1);(0,t.useEffect)(()=>{let n=g();!n||!u||o(`query($id: ID!) { cart(id: $id) { ${d} } }`,{id:n}).then(r=>r.cart&&a(r.cart)).catch(()=>{})},[]);let v=(0,t.useCallback)(async(n,r=1,C=null)=>{if(f(!0),!(!u||!n)){i(!0);try{let s=[$(n,r,C)];if(e?.id){let l=await o(`mutation($cartId: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${d} } } }`,{cartId:e.id,lines:s});a(l.cartLinesAdd.cart)}else{let l=await o(`mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { ${d} } } }`,{lines:s});a(l.cartCreate.cart),D(l.cartCreate.cart.id)}}finally{i(!1)}}},[e]),x=(0,t.useCallback)(async(n,r=1,C=null)=>{if(!u||!n){f(!0);return}i(!0);try{let s=await o("mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { checkoutUrl } } }",{lines:[$(n,r,C)]});window.location.href=s.cartCreate.cart.checkoutUrl}finally{i(!1)}},[]),A=(0,t.useCallback)(async n=>{if(e){i(!0);try{let r=await o(`mutation($cartId: ID!, $lineIds: [ID!]!) { cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${d} } } }`,{cartId:e.id,lineIds:[n]});a(r.cartLinesRemove.cart)}finally{i(!1)}}},[e]);return(0,h.jsx)(m.Provider,{value:{cart:e,open:L,setOpen:f,busy:w,addItem:v,buyNow:x,removeLine:A},children:c})}var E=()=>(0,t.useContext)(m);export{k as a,E as b};
