/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable('medicalrecords',(table)=>{
        table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
        table.uuid('patientId').notNullable().references('id').inTable('users').onDelete('CASCADE')
        table.uuid('doctorId').notNullable().references('id').inTable('doctors').onDelete('CASCADE')
        table.uuid('appointmentId').notNullable().references('id').inTable('appointments').onDelete('CASCADE')
        table.text('diagnosis').nullable()
        table.text('prescription').nullable()
        table.jsonb('attachments').nullable()

        table.timestamps(true,true)

        table.index('patientId')
        table.index('doctorId')
        table.index('appointmentId')
   
    })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('medicalrecords')
};
