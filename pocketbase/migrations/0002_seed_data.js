migrate(
  (app) => {
    // Seed Admin User
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    try {
      app.findAuthRecordByEmail('_pb_users_auth_', 'af.novaes@terra.com.br')
    } catch (_) {
      const admin = new Record(users)
      admin.setEmail('af.novaes@terra.com.br')
      admin.setPassword('Skip@Pass')
      admin.setVerified(true)
      admin.set('name', 'Admin')
      app.save(admin)
    }

    const stagesCol = app.findCollectionByNameOrId('stages')
    const termsCol = app.findCollectionByNameOrId('terms')

    const seedStages = [
      {
        name: 'Estudos e Topografia',
        slug: 'estudos-e-topografia',
        order: 1,
        icon_name: 'Map',
        description: 'Fase inicial de reconhecimento, marcação e estudos preliminares do terreno.',
      },
      {
        name: 'Infraestrutura',
        slug: 'infraestrutura',
        order: 2,
        icon_name: 'Shovel',
        description:
          'Fundações, terraplenagem e bases estruturais que transmitem as cargas ao solo.',
      },
      {
        name: 'Superestrutura',
        slug: 'superestrutura',
        order: 3,
        icon_name: 'Building2',
        description:
          'O esqueleto da obra: pilares, vigas, lajes e demais elementos de sustentação.',
      },
      {
        name: 'Vedações e Acabamentos',
        slug: 'vedacoes-e-acabamentos',
        order: 4,
        icon_name: 'BrickWall',
        description: 'Fechamento dos vãos, revestimentos de paredes, pisos e pinturas.',
      },
      {
        name: 'Limpeza e Entrega',
        slug: 'limpeza-e-entrega',
        order: 5,
        icon_name: 'Sparkles',
        description: 'Fase final de revisão, limpeza grossa e fina para a entrega das chaves.',
      },
    ]

    const stageMap = {}
    for (const s of seedStages) {
      let record
      try {
        record = app.findFirstRecordByData('stages', 'slug', s.slug)
      } catch (_) {
        record = new Record(stagesCol)
        record.set('name', s.name)
        record.set('slug', s.slug)
        record.set('order', s.order)
        record.set('icon_name', s.icon_name)
        record.set('description', s.description)
        app.save(record)
      }
      stageMap[s.slug] = record.id
    }

    const seedTerms = [
      {
        term: 'Teodolito',
        definition:
          'Instrumento óptico de precisão para medir ângulos horizontais e verticais na topografia, essencial para a locação da obra.',
        type: 'Substantivo',
        stage_id: stageMap['estudos-e-topografia'],
        illustration_url: 'https://img.usecurling.com/p/600/400?q=theodolite%20surveying',
      },
      {
        term: 'Levantamento Planialtimétrico',
        definition:
          'Mapeamento das medidas do terreno, detalhando desníveis (altimetria) e dimensões planas (planimetria).',
        type: 'Substantivo',
        stage_id: stageMap['estudos-e-topografia'],
        illustration_url: 'https://img.usecurling.com/p/600/400?q=topographic%20map',
      },
      {
        term: 'Piquetear',
        definition:
          'Marcar no terreno, com o uso de piquetes (estacas), os pontos notáveis de um projeto estrutural e topográfico.',
        type: 'Verbo',
        stage_id: stageMap['estudos-e-topografia'],
        illustration_url: 'https://img.usecurling.com/p/600/400?q=wooden%20stakes%20ground',
      },
    ]

    for (const t of seedTerms) {
      try {
        app.findFirstRecordByData('terms', 'term', t.term)
      } catch (_) {
        const record = new Record(termsCol)
        record.set('term', t.term)
        record.set('definition', t.definition)
        record.set('type', t.type)
        record.set('stage_id', t.stage_id)
        record.set('illustration_url', t.illustration_url)
        app.save(record)
      }
    }
  },
  (app) => {},
)
