const knex = require('knex')

const knexfile = require('../../knexfile')
const config = knexfile['development']
// console.log(config.connection.database)
const db = knex({
  client: 'pg',
  connection: {
   // connectionString: config.DATABASE_URL,
    host: 'localhost',
    port: config.connection.port,
    user: config.connection.user,
    database: config.connection.database,
    password: config.connection.password,
    //ssl: config['DB_SSL'] ? { rejectUnauthorized: false } : false,
  },
});

const connectdb = async()=>{
    try{
        
        await db.raw('SELECT 1')
       /// console.log('connected')
    }catch(error){
        console.error('error',error.message)
    }
}


module.exports={
    connectdb,
    db
}