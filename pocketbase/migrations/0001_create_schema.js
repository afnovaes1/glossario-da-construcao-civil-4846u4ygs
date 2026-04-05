migrate(
  (app) => {
    const stages = new Collection({
      name: 'stages',
      type: 'base',
      listRule: '',
      viewRule: '',
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'slug', type: 'text', required: true },
        { name: 'description', type: 'text' },
        { name: 'icon_name', type: 'text' },
        { name: 'order', type: 'number', required: true },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
    })
    app.save(stages)

    const stagesCol = app.findCollectionByNameOrId('stages')

    const terms = new Collection({
      name: 'terms',
      type: 'base',
      listRule: '',
      viewRule: '',
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'term', type: 'text', required: true },
        { name: 'definition', type: 'text', required: true },
        {
          name: 'type',
          type: 'select',
          required: true,
          values: ['Substantivo', 'Verbo'],
          maxSelect: 1,
        },
        {
          name: 'stage_id',
          type: 'relation',
          required: true,
          collectionId: stagesCol.id,
          cascadeDelete: true,
          maxSelect: 1,
        },
        { name: 'illustration_url', type: 'text' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
    })
    app.save(terms)
  },
  (app) => {
    try {
      app.delete(app.findCollectionByNameOrId('terms'))
      app.delete(app.findCollectionByNameOrId('stages'))
    } catch (_) {}
  },
)
