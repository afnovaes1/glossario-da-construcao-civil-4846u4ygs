migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    try {
      app.findAuthRecordByEmail('users', 'af.novaes@terra.com.br')
      return // already seeded
    } catch (_) {}

    const record = new Record(users)
    record.setEmail('af.novaes@terra.com.br')
    record.setPassword('Skip@Pass')
    record.setVerified(true)
    record.set('emailVisibility', true)
    record.set('name', 'af.novaes')
    record.set('professional_type', 'CREA')
    record.set('registration_number', '123456789')
    app.save(record)
  },
  (app) => {
    try {
      const record = app.findAuthRecordByEmail('users', 'af.novaes@terra.com.br')
      app.delete(record)
    } catch (_) {}
  },
)
