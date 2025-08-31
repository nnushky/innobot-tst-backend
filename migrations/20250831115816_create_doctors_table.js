/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    
  return knex.schema.createTable('doctors',(table)=>{
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))

    table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')

    table.string('name',50).notNullable()

    table.string('speciality',100).nullable() //need to be normalized, with another table, due to time limit cannot do it now

    table.string('bio',255).nullable()

    table.string('location',255).nullable() //need to be normalized, because of time limit, can do later.

    table.string('profilePicture',255).nullable() // can be url or uploaded path


    table.specificType('availableDays','text[]').nullable()
    table.jsonb('availableHours').nullable()

    table.timestamps(true,true)

    //to make filtering and selection faster

    table.index('speciality')
    table.index('location')
    table.index('user_id')

  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('doctors')
};
