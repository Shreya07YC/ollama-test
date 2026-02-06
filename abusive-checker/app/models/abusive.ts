import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
 
export default class Abusive extends BaseModel {
  @column({ isPrimary: true })
  public id!: number
 
  @column()
  public text!: string
 
  @column()
  public language!: string
 
  @column()
  public isAbusive!: boolean
 
  @column()
  public response!: Record<string, any> | null  
 
  @column()
  public processingTime!: number | null  
 
  @column.dateTime({ autoCreate: true })
  public createdAt!: DateTime
 
  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updatedAt!: DateTime
}
 