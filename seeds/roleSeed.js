const Role = require('../models/Role')

async function roleSeed() {
    await Role.deleteMany({})

    const roleData = await Role.insertMany([
        {
            name: 'user',
        },
        {
            name: 'creator',
        },
        {
            name: 'admin',
        },
    ])
}

module.exports = roleSeed