migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    if (!users.fields.getByName('professional_type')) {
      users.fields.add(
        new SelectField({
          name: 'professional_type',
          values: ['CREA', 'CAU'],
          maxSelect: 1,
        }),
      )
    }

    if (!users.fields.getByName('registration_number')) {
      users.fields.add(
        new TextField({
          name: 'registration_number',
        }),
      )
    }

    app.save(users)
  },
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    users.fields.removeByName('professional_type')
    users.fields.removeByName('registration_number')

    app.save(users)
  },
)
