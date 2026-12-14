// 2D Pixel-Art Sprites (Door OS Edition) — parodias pixeladas de modelos IA y objetos del sistema

export const PIXEL_SPRITES = {
  // Claudito el Pulpo (parodia pixelada de Claude)
  octopus: (size = 44) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="8" height="2" fill="#D97757"/>
      <rect x="3" y="4" width="10" height="5" fill="#D97757"/>
      <rect x="2" y="5" width="1" height="3" fill="#B45339"/>
      <rect x="13" y="5" width="1" height="3" fill="#B45339"/>
      <rect x="5" y="5" width="2" height="2" fill="#1E1B18"/>
      <rect x="9" y="5" width="2" height="2" fill="#1E1B18"/>
      <rect x="5" y="5" width="1" height="1" fill="#FFFFFF"/>
      <rect x="9" y="5" width="1" height="1" fill="#FFFFFF"/>
      <rect x="3" y="9" width="2" height="3" fill="#D97757"/>
      <rect x="6" y="9" width="2" height="4" fill="#E68A6B"/>
      <rect x="9" y="9" width="2" height="4" fill="#D97757"/>
      <rect x="12" y="9" width="1" height="3" fill="#B45339"/>
      <rect x="2" y="12" width="1" height="2" fill="#B45339"/>
      <rect x="7" y="13" width="1" height="1" fill="#B45339"/>
      <rect x="10" y="13" width="1" height="1" fill="#B45339"/>
    </svg>`,

  // Geminiano (parodia pixelada de Gemini)
  gemini: (size = 44) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="7" y="1" width="2" height="2" fill="#BAE6FD"/>
      <rect x="6" y="3" width="4" height="2" fill="#4CC2FF"/>
      <rect x="4" y="5" width="8" height="2" fill="#38BDF8"/>
      <rect x="2" y="7" width="12" height="2" fill="#0284C7"/>
      <rect x="4" y="9" width="8" height="2" fill="#38BDF8"/>
      <rect x="6" y="11" width="4" height="2" fill="#4CC2FF"/>
      <rect x="7" y="13" width="2" height="2" fill="#BAE6FD"/>
      <rect x="6" y="7" width="1" height="1" fill="#FFFFFF"/>
      <rect x="9" y="7" width="1" height="1" fill="#FFFFFF"/>
    </svg>`,

  // Cepeteo (parodia pixelada de ChatGPT)
  gpt: (size = 44) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" fill="#10B981"/>
      <rect x="3" y="4" width="10" height="8" fill="#059669"/>
      <rect x="5" y="12" width="6" height="2" fill="#10B981"/>
      <rect x="5" y="5" width="6" height="6" fill="#064E3B"/>
      <rect x="6" y="6" width="4" height="1" fill="#6EE7B7"/>
      <rect x="6" y="8" width="1" height="2" fill="#FFFFFF"/>
      <rect x="9" y="8" width="1" height="2" fill="#FFFFFF"/>
      <rect x="7" y="10" width="2" height="1" fill="#6EE7B7"/>
    </svg>`,

  // Copi-Clip (parodia pixelada de Copilot + Clippy)
  copilot: (size = 44) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" fill="#60A5FA"/>
      <rect x="4" y="4" width="2" height="9" fill="#3B82F6"/>
      <rect x="10" y="4" width="2" height="8" fill="#3B82F6"/>
      <rect x="6" y="12" width="4" height="2" fill="#2563EB"/>
      <rect x="7" y="5" width="2" height="5" fill="#93C5FD"/>
      <rect x="5" y="5" width="2" height="2" fill="#FFFFFF"/>
      <rect x="9" y="5" width="2" height="2" fill="#FFFFFF"/>
      <rect x="6" y="6" width="1" height="1" fill="#0F172A"/>
      <rect x="10" y="6" width="1" height="1" fill="#0F172A"/>
    </svg>`,

  // Llama-Turbo (parodia pixelada de Llama / Grok)
  llama: (size = 44) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="2" height="3" fill="#A78BFA"/>
      <rect x="9" y="2" width="2" height="3" fill="#A78BFA"/>
      <rect x="4" y="5" width="8" height="6" fill="#8B5CF6"/>
      <rect x="5" y="7" width="2" height="2" fill="#FEF08A"/>
      <rect x="9" y="7" width="2" height="2" fill="#FEF08A"/>
      <rect x="6" y="11" width="4" height="2" fill="#C4B5FD"/>
      <rect x="5" y="13" width="2" height="2" fill="#F59E0B"/>
      <rect x="9" y="13" width="2" height="2" fill="#EF4444"/>
    </svg>`,

  // UNO: Cabra/carnero estilo Aries ("El que gobierna bajo mis órdenes")
  unoGoat: (size = 58) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">
      <!-- Grandes cuernos en espiral estilo Aries -->
      <rect x="4" y="2" width="4" height="2" fill="#D97706"/>
      <rect x="2" y="3" width="3" height="2" fill="#F59E0B"/>
      <rect x="1" y="5" width="2" height="4" fill="#F59E0B"/>
      <rect x="2" y="9" width="3" height="2" fill="#FBBF24"/>
      <rect x="4" y="7" width="2" height="2" fill="#B45309"/>
      <rect x="7" y="3" width="2" height="2" fill="#B45309"/>

      <rect x="16" y="2" width="4" height="2" fill="#D97706"/>
      <rect x="19" y="3" width="3" height="2" fill="#F59E0B"/>
      <rect x="21" y="5" width="2" height="4" fill="#F59E0B"/>
      <rect x="19" y="9" width="3" height="2" fill="#FBBF24"/>
      <rect x="18" y="7" width="2" height="2" fill="#B45309"/>
      <rect x="15" y="3" width="2" height="2" fill="#B45309"/>

      <!-- Orejas laterales de cabra -->
      <rect x="4" y="6" width="2" height="2" fill="#CBD5E1"/>
      <rect x="18" y="6" width="2" height="2" fill="#CBD5E1"/>

      <!-- Frente ancha y cara alargada de cabra -->
      <rect x="7" y="4" width="10" height="3" fill="#F8FAFC"/>
      <rect x="6" y="6" width="12" height="4" fill="#F8FAFC"/>
      <rect x="8" y="10" width="8" height="3" fill="#E2E8F0"/>
      <!-- Franja frontal sutil -->
      <rect x="11" y="4" width="2" height="4" fill="#E2E8F0"/>

      <!-- Ojos de cabra -->
      <rect x="7" y="7" width="3" height="2" fill="#FFFFFF"/>
      <rect x="14" y="7" width="3" height="2" fill="#FFFFFF"/>
      <rect x="8" y="7" width="2" height="1" fill="#0F172A"/>
      <rect x="14" y="7" width="2" height="1" fill="#0F172A"/>

      <!-- Hocico estrecho y fosas nasales -->
      <rect x="9" y="12" width="6" height="2" fill="#CBD5E1"/>
      <rect x="10" y="12" width="1" height="1" fill="#475569"/>
      <rect x="13" y="12" width="1" height="1" fill="#475569"/>

      <!-- Barba puntiaguda característica de cabra -->
      <rect x="10" y="14" width="4" height="2" fill="#E2E8F0"/>
      <rect x="11" y="16" width="2" height="2" fill="#CBD5E1"/>

      <!-- Cruceta de titiritero bajo UNO -->
      <rect x="5" y="19" width="14" height="1" fill="#4CC2FF"/>
      <rect x="7" y="20" width="1" height="3" fill="#7DD3FC"/>
      <rect x="12" y="20" width="1" height="3" fill="#7DD3FC"/>
      <rect x="16" y="20" width="1" height="3" fill="#7DD3FC"/>
    </svg>`,

  // Cerebro Director 2D pixelado (recuperando el guiño clásico)
  brain: (size = 48) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="8" height="2" fill="#F472B6"/>
      <rect x="2" y="4" width="12" height="6" fill="#FB7185"/>
      <rect x="7" y="4" width="2" height="6" fill="#BE123C"/>
      <rect x="3" y="10" width="10" height="2" fill="#F43F5E"/>
      <rect x="4" y="6" width="3" height="2" fill="#0F172A"/>
      <rect x="9" y="6" width="3" height="2" fill="#0F172A"/>
      <rect x="7" y="6" width="2" height="1" fill="#38BDF8"/>
      <rect x="5" y="12" width="6" height="2" fill="#FDA4AF"/>
    </svg>`,

  // Buzón / Sobre pixelado para Contacto
  mail: (size = 40) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="2" y="4" width="12" height="8" fill="#E2E8F0"/>
      <rect x="3" y="5" width="10" height="1" fill="#38BDF8"/>
      <rect x="4" y="6" width="2" height="2" fill="#0284C7"/>
      <rect x="10" y="6" width="2" height="2" fill="#0284C7"/>
      <rect x="6" y="8" width="4" height="2" fill="#0284C7"/>
    </svg>`,

  // Papelera pixelada
  trash: (size = 40) => `
    <svg class="w11-px-svg" width="${size}" height="${size}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="5" y="2" width="6" height="1" fill="#94A3B8"/>
      <rect x="3" y="3" width="10" height="2" fill="#CBD5E1"/>
      <rect x="4" y="5" width="8" height="9" fill="#64748B"/>
      <rect x="6" y="7" width="1" height="5" fill="#CBD5E1"/>
      <rect x="9" y="7" width="1" height="5" fill="#CBD5E1"/>
    </svg>`,
};
