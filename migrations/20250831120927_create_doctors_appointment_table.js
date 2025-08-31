/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('appointments',(table)=>{
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    table.uuid('patientId').notNullable().references('id').inTable('users').onDelete('CASCADE')
    table.uuid('doctorId').notNullable().references('id').inTable('doctors').onDelete('CASCADE')
    table.date('date').notNullable()
    table.time('time').notNullable()
    table.enum('status',['pending','scheduled','confimed','completed','cancelled','rejected','absent']).defaultTo('pending')
    table.text('notes')
    table.timestamps(true,true)


    //Indexing

    table.index('date')
    table.index('patientId')
    table.index('doctorId')
    table.index('status')
    table.index('time')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('appointments')
};
