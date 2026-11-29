const Type = require('../models/Type')

async function typeSeed() {
    await Type.deleteMany({})

    const typeData = await Type.insertMany([
        {
            name: 'exhibition',
        },
        {
            name: 'dinner',
        },
        {
            name: 'lunch',
        },
    ])
}

module.exports = typeSeed