import { helpers } from '@vuelidate/validators'

export const errors = {
  required: 'Поле обязательно для заполнения',
  phone: 'Номер телефона неполный',
}

export const rangeRequired = helpers.withMessage(
  'Поля обязательны для заполнения',
  (value: [string, string]) => Array.isArray(value) && value[0] !== '' && value[1] !== '',
)

export const validRange = helpers.withMessage(
  'Начальное значение не может быть больше конечного',
  (value: [string, string]) => {
    if (!Array.isArray(value)) return false
    const [from, to] = value
    if (from === '' || to === '') return true
    return Number(from) <= Number(to)
  },
)

export const validDatesRange = helpers.withMessage(
  'Дата окончания должна быть позже даты начала',
  (value: [string, string]) => {
    if (!Array.isArray(value)) return false
    const [from, to] = value
    if (!from || !to) return true
    return new Date(from) <= new Date(to)
  },
)
