<template>
  <div
    class="z-50 bg-[#585858A3] fixed top-0 left-0 h-screen w-screen flex justify-center items-center"
    @click="emit('close')"
  >
    <div
      class="bg-white p-6 md:p-10 max-h-[90%] overflow-auto max-w-[90%] sm:min-w-[600px] lg:min-w-[800px]"
      @click.stop
    >
      <h4 class="font-semibold text-xl mb-10 leading-tight">
        Заполните заявку, чтобы стать резидентом
      </h4>
      <form
        class="space-y-5"
        novalidate
        @submit.prevent="submitForm"
      >
        <UiInput
          v-model:input-val="organizationName"
          label="Наименование организации / ИП"
          :class="{ error: v$.organizationName.$error }"
          :error-message="v$.organizationName.$error ? errors.required : ''"
        />
        <UiInput
          v-model:input-val="phone"
          v-maska="'+7 ### ###-##-##'"
          :class="{ error: v$.phone.$error }"
          :error-message="v$.phone.$error ? v$.phone.$errors?.[0]?.$message : ''"
          label="Контактный телефон"
        />
        <!-- флаг multiple туть -->
        <UiDropdown
          v-model:dropdown-val="areaType"
          :items="['Производственная площадь', 'Склад', 'Офис']"
          label="Тип помещения"
          :class="{ error: v$.areaType.$error }"
          :error-message="v$.areaType.$error ? errors.required : ''"
          multiple
        />
        <UiInput
          v-model:input-val="address"
          label="Адрес"
          :class="{ error: v$.address.$error }"
          :error-message="v$.address.$error ? errors.required : ''"
        />
        <UiNumbersRange
          v-model="areaRange"
          label="Площадь помещения (м2)"
          :class="{ error: v$.areaRange.$error }"
          :error-message="v$.areaRange.$error ? v$.areaRange.$errors?.[0]?.$message : ''"
        />
        <UiDatesRange
          v-model="datesRange"
          label="Дата начала аренды"
          :class="{ error: v$.datesRange.$error }"
          :error-message="v$.datesRange.$error ? v$.datesRange.$errors?.[0]?.$message : ''"
        />
        <div class="text-center">
          <UiButton
            type="submit"
            :loading="load"
            title="Отправить"
          />
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useVuelidate } from '@vuelidate/core'
import { required, minLength, helpers } from '@vuelidate/validators'
import { errors, rangeRequired, validRange, validDatesRange } from '~/helpers/errors'

const emit = defineEmits(['close'])

const load = ref(false)

const organizationName = ref('')
const phone = ref('')
const address = ref('')
const areaRange = ref<[string, string]>(['', ''])
const datesRange = ref<[string, string]>(['', ''])
const areaType = ref(null)

const rules = computed(() => ({
  organizationName: {
    required,
  },
  address: {
    required,
  },
  areaType: {
    required,
  },
  phone: {
    required: helpers.withMessage(errors.required, required),
    minLength: helpers.withMessage(errors.phone, minLength(16)),
  },
  areaRange: {
    rangeRequired,
    validRange,
  },
  datesRange: {
    rangeRequired,
    validDatesRange,
  },
}))

const v$ = useVuelidate(rules, { organizationName, address, phone, areaType, areaRange, datesRange })

const fakeSubmit = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const payload = {
        organizationName: organizationName.value,
        phone: phone.value,
        address: address.value,
        areaRange: areaRange.value,
        datesRange: datesRange.value,
        areaType: areaType.value,
      }
      resolve(payload)
    }, 2000)
  })
}

const submitForm = async () => {
  v$.value.$validate()
  if (!v$.value.$error) {
    load.value = true
    try {
      const res = await fakeSubmit()
      console.log(res)
      alert('Форма отправлена')
      organizationName.value = ''
      phone.value = ''
      address.value = ''
      areaRange.value = ['', '']
      datesRange.value = ['', '']
      areaType.value = null
      v$.value.$reset()
    }
    finally {
      load.value = false
    }
  }
}
</script>

<style scoped>

</style>
