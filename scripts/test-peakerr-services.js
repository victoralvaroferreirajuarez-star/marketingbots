#!/usr/bin/env node

const API_BASE = "https://www.kynto.online";

async function listServices() {
  console.log("🔧 Obteniendo lista de servicios de Peakerr...\n");

  try {
    const res = await fetch(`${API_BASE}/api/peakerr/services`);
    const data = await res.json();

    if (data.error) {
      console.log("❌ Error:", data.error);
      return;
    }

    const services = data.services || data;
    console.log(`📋 Encontrados ${services.length} servicios\n`);

    services.slice(0, 10).forEach((s) => {
      console.log(`   ID: ${s.service}`);
      console.log(`   Nombre: ${s.name}`);
      console.log(`   Mínimo: ${s.min}`);
      console.log(`   Máximo: ${s.max}`);
      console.log(`   Precio: $${s.rate}/1k`);
      console.log("   ---");
    });

    if (services.length > 10) {
      console.log(`   ... y ${services.length - 10} más`);
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

listServices();
