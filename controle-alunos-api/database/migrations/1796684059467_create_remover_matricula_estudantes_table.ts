
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'estudantes'

  async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn('matricula')
      table.string('email').notNullable().alter()
    })
  }

  async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('matricula').notNullable().unique()
      table.string('email').nullable().alter()
    })
  }
}
