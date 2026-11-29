const Category = require('../models/Category')

async function categorySeed() {
    await Category.deleteMany({})

    const categoryData = await Category.insertMany([
        {
            name: 'ict',
        },
        {
            name: 'finance',
        },
        {
            name: 'business',
        },
    ])
}

module.exports = categorySeed