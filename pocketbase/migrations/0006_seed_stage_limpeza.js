migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId('stages')

    try {
      app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
      return // already exists
    } catch (_) {}

    const record = new Record(collection)
    record.set('name', 'Limpeza Pós-Obra e Entrega')
    record.set('slug', 'limpeza-pos-obra-e-entrega')
    record.set('description', 'Termos, procedimentos e documentação da etapa final da obra.')
    record.set('icon_name', 'CheckCircle')
    record.set('order', 5)

    app.save(record)
  },
  (app) => {
    try {
      const record = app.findFirstRecordByData('stages', 'slug', 'limpeza-pos-obra-e-entrega')
      app.delete(record)
    } catch (_) {}
  },
)
