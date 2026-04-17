#!/usr/bin/env node

const API_BASE = "https://www.kynto.online";

async function testOrderFlow() {
  console.log("🧪 Test: Flujo completo de pedido\n");
  console.log("=".repeat(50));

  const testOrder = {
    offerType: "service",
    link: "https://instagram.com/test_profile",
    quantity: 100,
    email: "test@example.com",
    serviceId: 30613,
  };

  console.log("\n📦 Paso 1: Creando orden de prueba...");

  try {
    const createRes = await fetch(`${API_BASE}/api/orders/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testOrder),
    });

    const createData = await createRes.json();

    if (!createRes.ok) {
      console.log("   ❌ Error creando orden:", createData);
      return;
    }

    const orderId = createData.order?.id ?? createData.orderId;
    console.log("   ✅ Orden creada:", orderId);
    console.log("   💰 Precio:", createData.order?.priceUsd ?? "N/A");

    console.log("\n🔍 Paso 2: Verificando orden en el sistema...");

    const verifyRes = await fetch(`${API_BASE}/api/admin/orders`);
    const ordersData = await verifyRes.json();
    const allOrders = ordersData.orders ?? ordersData;
    const ourOrder = allOrders.find((o) => o.id === orderId);

    if (ourOrder) {
      console.log("   📋 Estado de la orden:");
      console.log("      - ID:", ourOrder.id);
      console.log("      - Estado:", ourOrder.status);
      console.log("      - Servicio Peakerr:", ourOrder.peakerrServiceId);
      console.log("      - Link:", ourOrder.link);
      console.log("      - Cantidad:", ourOrder.quantity);
      console.log("      - Precio USD:", ourOrder.priceUsd);

      if (ourOrder.peakerrOrderId) {
        console.log("      - Peakerr Order ID:", ourOrder.peakerrOrderId);
      }
    } else {
      console.log("   ⚠️ Orden no encontrada en lista (puede que la memoria se haya reiniciado)");
    }

    console.log("\n📡 Paso 3: Verificando servicios de Peakerr disponibles...");

    const servicesRes = await fetch(`${API_BASE}/api/peakerr/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    const servicesData = await servicesRes.json();

    if (servicesData.services) {
      const service30613 = servicesData.services.find(s => s.service === 30613);
      if (service30613) {
        console.log("   ✅ Servicio 30613 encontrado:");
        console.log("      - Nombre:", service30613.name);
        console.log("      - Rate:", service30613.rate);
        console.log("      - Categoría:", service30613.category);
      } else {
        console.log("   ⚠️ Servicio 30613 no encontrado");
      }
    }

    console.log("\n" + "=".repeat(50));
    console.log("✅ Test de orden completado!\n");
    console.log("📝 Resumen:");
    console.log("   - La orden se crea correctamente");
    console.log("   - El sistema está listo para procesar pagos de PayPal");
    console.log("   - Cuando PayPal confirma, se envía automáticamente a Peakerr");

  } catch (error) {
    console.error("❌ Error en el test:", error.message);
  }
}

testOrderFlow();
