migrate(
  (app) => {
    let stageRecord
    try {
      stageRecord = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
    } catch (_) {
      return // stage not found, skip seeding terms
    }

    const termsCollection = app.findCollectionByNameOrId('terms')

    const termsToInsert = [
      {
        term: 'Aceitação da obra',
        def: 'Ato formal ou informal em que o cliente reconhece que a obra foi concluída conforme contratado.',
      },
      {
        term: 'Acabamento final',
        def: 'Última etapa de refinamento visual e funcional antes da entrega.',
      },
      {
        term: 'Aspiração técnica',
        def: 'Remoção de poeira fina com equipamentos específicos (aspiradores industriais), evitando dispersão.',
      },
      {
        term: 'Checklist de entrega',
        def: 'Lista sistematizada de verificação dos itens executados e condições da obra.',
      },
      {
        term: 'Conferência final',
        def: 'Inspeção geral para validação de execução, limpeza e funcionamento.',
      },
      {
        term: 'Descarte de resíduos',
        def: 'Destinação adequada dos materiais remanescentes da obra.',
      },
      {
        term: 'Desmobilização de obra',
        def: 'Retirada de equipamentos, materiais e estruturas provisórias.',
      },
      {
        term: 'Despoeiramento',
        def: 'Remoção de partículas finas de superfícies, comum após lixamento ou corte.',
      },
      {
        term: 'Entrega técnica',
        def: 'Apresentação formal da obra com explicações de uso, funcionamento e cuidados.',
      },
      {
        term: 'Entrega provisória',
        def: 'Liberação inicial da obra, ainda sujeita a ajustes finais.',
      },
      { term: 'Entrega definitiva', def: 'Conclusão formal após correções e validação final.' },
      {
        term: 'Higienização pós-obra',
        def: 'Limpeza profunda para remoção de resíduos de construção (cimento, tinta, poeira).',
      },
      {
        term: 'Limpeza fina',
        def: 'Etapa detalhada de limpeza voltada ao acabamento, removendo manchas, respingos e resíduos aderidos.',
      },
      { term: 'Limpeza grossa', def: 'Remoção inicial de entulho e sujeira pesada.' },
      {
        term: 'Limpeza pós-obra',
        def: 'Conjunto de procedimentos para tornar o ambiente apto ao uso.',
      },
      {
        term: 'Mancha de cimento (nata de cimento)',
        def: 'Resíduo superficial endurecido sobre pisos ou revestimentos.',
      },
      { term: 'Mancha de tinta', def: 'Resíduos de pintura não removidos durante execução.' },
      {
        term: 'Organização de canteiro (final)',
        def: 'Ajuste e limpeza do espaço após execução, preparando para entrega.',
      },
      {
        term: 'Polimento',
        def: 'Tratamento de superfície para melhoria estética e acabamento final.',
      },
      {
        term: 'Proteção removida',
        def: 'Retirada de plásticos, fitas e coberturas provisórias de proteção.',
      },
      {
        term: 'Recebimento da obra',
        def: 'Ato pelo qual o contratante assume a posse e responsabilidade do imóvel.',
      },
      {
        term: 'Resíduo de obra',
        def: 'Material descartado durante execução (entulho, embalagens, sobras).',
      },
      { term: 'Retirada de entulho', def: 'Remoção de restos de materiais da construção.' },
      { term: 'Retoque final', def: 'Correção pontual de imperfeições após inspeção.' },
      {
        term: 'Termo de entrega',
        def: 'Documento formal que registra a conclusão da obra e suas condições.',
      },
      {
        term: 'Termo de recebimento provisório',
        def: 'Documento que formaliza entrega inicial com possíveis pendências.',
      },
      {
        term: 'Termo de recebimento definitivo',
        def: 'Documento que confirma a aceitação plena da obra.',
      },
      {
        term: 'Teste de funcionamento',
        def: 'Verificação prática de sistemas (hidráulico, elétrico, estrutural quando aplicável).',
      },
      {
        term: 'Vistoria de entrega',
        def: 'Inspeção técnica realizada antes da entrega ao cliente.',
      },
      {
        term: 'Vistoria conjunta',
        def: 'Inspeção realizada com presença do cliente e responsável técnico.',
      },
    ]

    for (const item of termsToInsert) {
      try {
        app.findFirstRecordByData('terms', 'term', item.term)
      } catch (_) {
        const record = new Record(termsCollection)
        record.set('term', item.term)
        record.set('definition', item.def)
        record.set('type', 'Substantivo')
        record.set('stage_id', stageRecord.id)
        app.save(record)
      }
    }
  },
  (app) => {
    const termsToInsert = [
      'Aceitação da obra',
      'Acabamento final',
      'Aspiração técnica',
      'Checklist de entrega',
      'Conferência final',
      'Descarte de resíduos',
      'Desmobilização de obra',
      'Despoeiramento',
      'Entrega técnica',
      'Entrega provisória',
      'Entrega definitiva',
      'Higienização pós-obra',
      'Limpeza fina',
      'Limpeza grossa',
      'Limpeza pós-obra',
      'Mancha de cimento (nata de cimento)',
      'Mancha de tinta',
      'Organização de canteiro (final)',
      'Polimento',
      'Proteção removida',
      'Recebimento da obra',
      'Resíduo de obra',
      'Retirada de entulho',
      'Retoque final',
      'Termo de entrega',
      'Termo de recebimento provisório',
      'Termo de recebimento definitivo',
      'Teste de funcionamento',
      'Vistoria de entrega',
      'Vistoria conjunta',
    ]

    for (const term of termsToInsert) {
      try {
        const record = app.findFirstRecordByData('terms', 'term', term)
        app.delete(record)
      } catch (_) {}
    }
  },
)
