/* 煎和鍋貼｜網站共用設定（index.html、order.html 都會讀取）
 *
 * ORDER_API_URL：Google Apps Script 網頁應用程式網址（部署方式見 gas/README.md）
 *   - 結帳送出訂單、訂單查詢都會用到
 *   - 留空時結帳為「模擬結帳」，訂單查詢頁會顯示尚未啟用
 */
const ORDER_API_URL = 'https://script.google.com/macros/s/AKfycbwhAHntxCJk8Cofc4NxFvICE8A2LV7BlhOB3qtdYUGPUmt79b8QcJoGi-cC2pGQp8PJFQ/exec';

/* 在這台裝置上記住最近的訂單（訂單編號＋手機），讓訂單查詢頁可以一鍵查詢 */
const MY_ORDERS_KEY = 'jianhe_my_orders';
function loadMyOrders() {
  try { return JSON.parse(localStorage.getItem(MY_ORDERS_KEY)) || []; } catch { return []; }
}
function rememberOrder(orderNo, phone) {
  try {
    const list = loadMyOrders().filter(o => o.no !== orderNo);
    list.unshift({ no: orderNo, phone, at: Date.now() });
    localStorage.setItem(MY_ORDERS_KEY, JSON.stringify(list.slice(0, 8)));
  } catch { /* 無痕模式等情況下無法儲存，不影響下單 */ }
}
