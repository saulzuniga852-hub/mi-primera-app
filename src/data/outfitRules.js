const recommendationMatrix = {
  frio: {
    trabajo: {
      casual: 'Suéter de lana, jeans oscuros, botines y bufanda ligera.',
      elegante: 'Abrigo estructurado, pantalón de vestir, blusa de seda y botas de cuero.',
      deportivo: 'Sudadera térmica, joggers sobrios, tenis blancos y chaqueta acolchada.',
    },
    fiesta: {
      casual: 'Chaqueta de mezclilla con forro, vestido midi y botines.',
      elegante: 'Abrigo largo, vestido negro, medias térmicas y tacones cerrados.',
      deportivo: 'Bomber gruesa, top manga larga, falda deportiva y tenis urbanos.',
    },
    diario: {
      casual: 'Cárdigan cálido, camiseta básica, pantalón recto y sneakers.',
      elegante: 'Gabardina, cuello alto, pantalón sastre y mocasines.',
      deportivo: 'Chamarra rompevientos térmica, leggings gruesos y tenis running.',
    },
  },
  templado: {
    trabajo: {
      casual: 'Blazer ligero, camiseta lisa, chinos y loafers.',
      elegante: 'Blusa fluida, pantalón palazzo y zapatos de tacón medio.',
      deportivo: 'Polo de algodón, pantalón jogger formal y tenis minimalistas.',
    },
    fiesta: {
      casual: 'Camisa abierta, top básico, falda midi y sandalias.',
      elegante: 'Vestido satinado, blazer corto y tacones.',
      deportivo: 'Conjunto monocromático athleisure y tenis limpios.',
    },
    diario: {
      casual: 'Playera de algodón, jeans mom fit y tenis cómodos.',
      elegante: 'Camisa estructurada, pantalón recto y zapatos oxford.',
      deportivo: 'Top transpirable, pants slim y chamarra ligera.',
    },
  },
  caluroso: {
    trabajo: {
      casual: 'Camisa de lino, pantalón fresco y mocasines sin calceta.',
      elegante: 'Blusa sin mangas, falda lápiz ligera y sandalias elegantes.',
      deportivo: 'Polo dry-fit, pantalón tobillero y tenis transpirables.',
    },
    fiesta: {
      casual: 'Vestido fresco estampado, sandalias planas y bolso pequeño.',
      elegante: 'Vestido fluido, accesorios dorados y sandalias de tiras.',
      deportivo: 'Set deportivo de tela ligera y sneakers de malla.',
    },
    diario: {
      casual: 'Camiseta holgada, shorts de tiro alto y sandalias cómodas.',
      elegante: 'Mono corto elegante, alpargatas y bolso estructurado.',
      deportivo: 'Tank top, biker shorts y tenis ligeros.',
    },
  },
};

const imageMatrix = {
  frio: {
    trabajo: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1000&q=80',
    fiesta: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1000&q=80',
    diario: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80',
  },
  templado: {
    trabajo: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80',
    fiesta: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1000&q=80',
    diario: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80',
  },
  caluroso: {
    trabajo: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=80',
    fiesta: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
    diario: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
  },
};

export const getOutfitRecommendation = ({ clima, ocasion, estilo }) => {
  return (
    recommendationMatrix[clima]?.[ocasion]?.[estilo] ??
    'Combina prendas cómodas en capas ligeras y añade un accesorio que refleje tu estilo.'
  );
};

export const getOutfitImage = ({ clima, ocasion }) => {
  return (
    imageMatrix[clima]?.[ocasion] ??
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80'
  );
};

export const optionSets = {
  clima: [
    { label: 'Frío', value: 'frio' },
    { label: 'Templado', value: 'templado' },
    { label: 'Caluroso', value: 'caluroso' },
  ],
  ocasion: [
    { label: 'Trabajo', value: 'trabajo' },
    { label: 'Fiesta', value: 'fiesta' },
    { label: 'Día a día', value: 'diario' },
  ],
  estilo: [
    { label: 'Casual', value: 'casual' },
    { label: 'Elegante', value: 'elegante' },
    { label: 'Deportivo', value: 'deportivo' },
  ],
};
