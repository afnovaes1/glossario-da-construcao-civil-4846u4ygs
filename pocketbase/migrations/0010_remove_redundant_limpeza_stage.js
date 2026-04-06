migrate(
  (app) => {
    // 1. Find the target stage to consolidate terms into
    let targetStage
    try {
      targetStage = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
    } catch (_) {
      // Fallback to name if slug isn't exact
      try {
        targetStage = app.findFirstRecordByData('stages', 'name', 'Limpeza Pós-Obra e Entrega')
      } catch (_) {
        console.log("Target stage 'Limpeza Pós-Obra e Entrega' not found. Skipping consolidation.")
        return // Target doesn't exist, cannot consolidate
      }
    }

    // 2. Find the redundant source stage to remove
    let sourceStage
    try {
      sourceStage = app.findFirstRecordByData('stages', 'name', 'Limpeza e Entrega')
    } catch (_) {
      // Fallback to possible slugs
      try {
        sourceStage = app.findFirstRecordByData('stages', 'slug', 'limpeza-e-entrega')
      } catch (_) {
        try {
          sourceStage = app.findFirstRecordByData('stages', 'slug', 'limpeza')
        } catch (_) {
          console.log(
            "Source stage 'Limpeza e Entrega' not found. Already consolidated or missing.",
          )
          return // Source already removed or never existed
        }
      }
    }

    // Prevent moving if they are somehow the same record
    if (sourceStage.id === targetStage.id) {
      return
    }

    // 3. Find all terms pointing to the redundant source stage
    const terms = app.findRecordsByFilter(
      'terms',
      "stage_id = '" + sourceStage.id + "'",
      '',
      10000,
      0,
    )

    // 4. Update the terms to point to the new target stage
    for (let i = 0; i < terms.length; i++) {
      const term = terms[i]
      term.set('stage_id', targetStage.id)
      app.save(term)
    }

    // 5. Delete the redundant source stage
    app.delete(sourceStage)
  },
  (app) => {
    // --- Revert logic ---

    let targetStage
    try {
      targetStage = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
    } catch (_) {
      try {
        targetStage = app.findFirstRecordByData('stages', 'name', 'Limpeza Pós-Obra e Entrega')
      } catch (_) {
        return
      }
    }

    // 1. Recreate the old source stage
    const stagesCol = app.findCollectionByNameOrId('stages')
    let sourceStage
    try {
      sourceStage = app.findFirstRecordByData('stages', 'name', 'Limpeza e Entrega')
    } catch (_) {
      sourceStage = new Record(stagesCol)
      sourceStage.set('name', 'Limpeza e Entrega')
      sourceStage.set('slug', 'limpeza-e-entrega')
      sourceStage.set(
        'description',
        'Fase final de revisão, limpeza grossa e fina para a entrega das chaves.',
      )
      sourceStage.set('icon_name', 'Sparkles')
      sourceStage.set('order', 85)
      app.save(sourceStage)
    }

    // 2. Move known terms back to the old stage
    const termsToMove = [
      'Assear',
      'Desentulhar',
      'Hidrojatear',
      'Lavar',
      'Revisar',
      'Roçar',
      'Varrer',
      'Vistoriar',
    ]

    for (let i = 0; i < termsToMove.length; i++) {
      try {
        const term = app.findFirstRecordByData('terms', 'term', termsToMove[i])
        if (term.get('stage_id') === targetStage.id) {
          term.set('stage_id', sourceStage.id)
          app.save(term)
        }
      } catch (_) {
        // Term might not exist, skip safely
      }
    }
  },
)
