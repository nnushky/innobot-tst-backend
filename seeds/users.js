const bcrypt = require('bcryptjs')
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  const hashPassword = await bcrypt.hash('innobot123',12)

  await knex('users').del()

  await knex('users').insert([
    {name: 'Admin User',email:'innobot@test.com',password:hashPassword,role:'admin'}
  ]);
};
