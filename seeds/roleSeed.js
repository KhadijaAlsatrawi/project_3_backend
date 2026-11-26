const Role = require('../models/Role')

async function roleSeed() {
    await Role.deleteMany({})

    const roleData = await Role.insertMany([
        {
            name: 'User',
        },
        {
            name: 'Creator',
        }
    ])
}

module.exports = roleSeed