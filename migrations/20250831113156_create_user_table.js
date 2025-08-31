/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('users',(table)=>{
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
        table.string('name',30).notNullable()
        table.string('email',50).notNullable().unique()
        table.string('password',255).notNullable()
        table.enum('role',['patient','doctor','admin']).notNullable()
        table.timestamps(true,true)
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('users')
};
