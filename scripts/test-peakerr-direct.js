#!/usr/bin/env node

const API_BASE = "https://www.kynto.online";

async function testPeakerrDirect() {
  console.log("🔧 Test: Conexión directa a Peakerr\n");

  const order = {
    service: 30616,
    link: "https://instagram.com/test_profile",
    quantity: 100,
  };

  console.log("📡 Enviando orden a Peakerr...");
  console.log("   Servicio:", order.service);
  console.log("   Link:", order.link);
  console.log("   Cantidad:", order.quantity);

  try {
    const res = await fetch(`${API_BASE}/api/peakerr/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    const text = await res.text();
    console.log("\n📋 Respuesta HTTP:", res.status);
    console.log("📋 Body:", text.slice(0, 500));

    if (res.ok) {
      const data = JSON.parse(text);
      console.log("\n✅ ¡Peakerr conectado correctamente!");
      console.log("   Peakerr Order ID:", data.peakerrOrder);
    } else {
      console.log("\n❌ Error conectando a Peakerr");
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

testPeakerrDirect();
