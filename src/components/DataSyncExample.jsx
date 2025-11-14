import React, { useState, useEffect } from 'react';
import { 
  useCart, 
  useWishlist, 
  useOrders, 
  useDataSync 
} from '../contexts';
import { 
  useCartSync, 
  useWishlistSync, 
  useOrdersSync 
} from '../hooks';

const DataSyncExample = () => {
  const { totalItems: cartItems } = useCart();
  const { totalWishlistItems } = useWishlist();
  const { totalOrders } = useOrders();
  const dataSync = useDataSync();
  
  const [lastCartUpdate, setLastCartUpdate] = useState(null);
  const [lastWishlistUpdate, setLastWishlistUpdate] = useState(null);
  const [lastOrderUpdate, setLastOrderUpdate] = useState(null);

  useCartSync((data) => {
    setLastCartUpdate({
      action: data.action,
      time: new Date().toLocaleTimeString()
    });
  });

  useWishlistSync((data) => {
    setLastWishlistUpdate({
      action: data.action,
      time: new Date().toLocaleTimeString()
    });
  });

  useOrdersSync((data) => {
    setLastOrderUpdate({
      action: data.action,
      time: new Date().toLocaleTimeString()
    });
  });

  useEffect(() => {
    const handleCustomEvent = (event) => {
      if (!event?.detail?.action) return;
      const payload = {
        action: event.detail.action,
        time: new Date().toLocaleTimeString()
      };

      if (event.type === 'data:wishlist') {
        setLastWishlistUpdate(payload);
      } else if (event.type === 'data:orders') {
        setLastOrderUpdate(payload);
      } else {
        setLastCartUpdate(payload);
      }
    };

    window.addEventListener('data:cart', handleCustomEvent);
    window.addEventListener('data:wishlist', handleCustomEvent);
    window.addEventListener('data:orders', handleCustomEvent);

    return () => {
      window.removeEventListener('data:cart', handleCustomEvent);
      window.removeEventListener('data:wishlist', handleCustomEvent);
      window.removeEventListener('data:orders', handleCustomEvent);
    };
  }, []);

  const triggerManualUpdate = () => {
    dataSync.emitCartUpdate({ 
      action: 'manual_test', 
      timestamp: Date.now() 
    });
  };

  return (
    <div className="p-5 border-2 border-gray-300 rounded-lg m-5 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Real-Time Data Sync Demo</h2>
      
      <div className="mt-5">
        <h3 className="text-xl font-semibold mb-2">Current State</h3>
        <p className="mb-1">Cart Items: {cartItems}</p>
        <p className="mb-1">Wishlist Items: {totalWishlistItems}</p>
        <p className="mb-1">Total Orders: {totalOrders}</p>
      </div>

      <div className="mt-5">
        <h3 className="text-xl font-semibold mb-2">Last Updates</h3>
        {lastCartUpdate && (
          <p className="mb-1">Cart: {lastCartUpdate.action} at {lastCartUpdate.time}</p>
        )}
        {lastWishlistUpdate && (
          <p className="mb-1">Wishlist: {lastWishlistUpdate.action} at {lastWishlistUpdate.time}</p>
        )}
        {lastOrderUpdate && (
          <p className="mb-1">Orders: {lastOrderUpdate.action} at {lastOrderUpdate.time}</p>
        )}
      </div>

      <div className="mt-5">
        <button 
          onClick={triggerManualUpdate}
          className="px-5 py-2.5 bg-blue-600 text-white border-none rounded cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Trigger Manual Update
        </button>
      </div>

      <div className="mt-5 p-2.5 bg-yellow-100 rounded">
        <strong>Try this:</strong>
        <ul className="list-disc pl-5 mt-2">
          <li>Add items to cart in another tab - this component will update!</li>
          <li>Add items to wishlist - watch the counter change</li>
          <li>Open DevTools console to see sync events</li>
        </ul>
      </div>
    </div>
  );
};

export default DataSyncExample;
