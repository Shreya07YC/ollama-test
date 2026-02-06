import vine, { Vine } from '@vinejs/vine'

export const checkAbuseValidator = vine.compile(
  vine.object({
    text: vine
      .string()
      .trim()
      .minLength(1)
      .maxLength(2000)
      .escape(), 

    language: vine
      .string()
      .trim()
      .maxLength(10)
  })
)