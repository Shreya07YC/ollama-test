import { BaseSchema } from '@adonisjs/lucid/schema'
 
export default class extends BaseSchema {
  protected tableName = 'abusives'
 
  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.string('text', 1000).notNullable()  
      table.string('language', 10).notNullable()  
      table.boolean('is_abusive').notNullable().defaultTo(false)
      table.jsonb('response').nullable()  
      table.float('processing_time').nullable()  
      table.timestamps(true)
    })
  }
 
  async down() {
    this.schema.dropTable(this.tableName)
  }
}
 