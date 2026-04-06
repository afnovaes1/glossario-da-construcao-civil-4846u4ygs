migrate(
  (app) => {
    try {
      const sourceStage = app.findFirstRecordByData('stages', 'slug', 'limpeza')
      const targetStage = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')

      // Move all terms from source to target
      const terms = app.findRecordsByFilter('terms', `stage_id = '${sourceStage.id}'`, '', 1000, 0)
      for (let i = 0; i < terms.length; i++) {
        terms[i].set('stage_id', targetStage.id)
        app.save(terms[i])
      }

      // Delete the old stage
      app.delete(sourceStage)
    } catch (err) {
      console.log('Migration skipped: Source or target stage not found.')
    }
  },
  (app) => {
    try {
      const targetStage = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
      const stagesCol = app.findCollectionByNameOrId('stages')

      let sourceStage
      try {
        sourceStage = app.findFirstRecordByData('stages', 'slug', 'limpeza')
      } catch (_) {
        sourceStage = new Record(stagesCol)
        sourceStage.set('name', 'Limpeza')
        sourceStage.set('slug', 'limpeza')
        sourceStage.set('description', 'Limpeza geral da obra')
        sourceStage.set('icon_name', 'Sparkles')
        sourceStage.set('order', targetStage.get('order') + 1)
        app.save(sourceStage)
      }
    } catch (err) {
      console.log('Revert skipped: Target stage not found or could not recreate source stage.')
    }
  },
)
